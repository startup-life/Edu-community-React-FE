import { useCallback, useMemo, useRef, useState } from 'react';

/*
  useForm 훅
  - 범용 폼(Form) 상태/검증/제출을 한 곳에서 관리하기 위한 커스텀 훅이다.
  - 동기/비동기 검증, 블러/체인지 시점 제어, 제출/리셋, 필드 바인딩까지 지원한다.
  
  매개변수(options):
  - initialValues: 초기 입력값 객체 (예: { email: '', password: '' })
  - validators: 동기 검증 함수 모음 (예: { email: (value, values) => '에러문구' | null })
  - asyncValidators: 비동기 검증 함수 모음 (예: { email: async (value, values) => '에러' | null })
  - validateOnBlur: true일 때 blur 시 자동 검증
  - validateOnChange: true일 때 change 시 자동 검증
  - onSubmit: 최종 제출 함수 (성공/실패 처리 로직 작성)
  
  반환값:
  - values: 현재 입력값 객체
  - errors: 각 필드의 에러 메시지 (null이면 에러 없음)
  - touched: 블러 처리가 되었는지 여부
  - submitting: 제출 중 여부
  - isDirty: 초기값 대비 입력값이 바뀌었는지 여부
  - isValid: 에러가 하나도 없으면 true
  - handleChange(name): onChange 핸들러 생성기
  - handleBlur(name): onBlur 핸들러 생성기
  - handleSubmit(fn?): onSubmit 핸들러 생성기 (옵션 fn이 없으면 options.onSubmit 사용)
  - bind(name): { value, onChange, onBlur, name } 형태로 엘리먼트에 바로 바인딩
  - setValue(name, v): 단일 필드 값 설정
  - setValues(obj): 여러 값을 한 번에 설정
  - reset(): 폼을 초기 상태로 되돌림
  - validateField(name): 단일 필드 검증 실행
  - validateForm(): 전체 폼 검증 실행
  - clearError(name): 특정 필드 에러 제거
  - setFieldError(name, msg): 특정 필드 에러 강제 설정
*/
export default function useForm({
  initialValues = {},
  validators = {},
  asyncValidators = {},
  validateOnBlur = true,
  validateOnChange = false,
  onSubmit,
}) {
  const initialRef = useRef(initialValues);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const validationTokenRef = useRef({});

  // 파생 상태: 변경 여부
  // - 초기값(initialRef.current)과 현재값(values)을 키 단위로 비교해서 하나라도 다르면 true
  const isDirty = useMemo(() => {
    const keys = new Set([...Object.keys(initialRef.current ?? {}), ...Object.keys(values ?? {})]);
    for (const k of keys) {
      if ((initialRef.current ?? {})[k] !== (values ?? {})[k]) {
        return true;
      }
    }
    return false;
  }, [values]);

  // 파생 상태: 에러가 하나도 없으면 유효
  const isValid = useMemo(() => {
    return Object.values(errors).every((e) => !e);
  }, [errors]);

  // 단일 필드 값 설정 도우미
  const setValue = useCallback((name, next) => {
    setValues((prev) => ({ ...prev, [name]: next }));
  }, []);

  // 특정 필드 에러 수동 설정
  const setFieldError = useCallback((name, errorMessage) => {
    setErrors((prev) => ({ ...prev, [name]: errorMessage || null }));
  }, []);

  // 특정 필드 에러 제거
  const clearError = useCallback((name) => {
    setErrors((prev) => ({ ...prev, [name]: null }));
  }, []);

  // 모든 필드를 touched 처리 (제출 시 전체 검증 유도)
  const setAllTouched = useCallback(() => {
    const next = {};
    Object.keys(values ?? {}).forEach((k) => (next[k] = true));
    setTouched(next);
  }, [values]);

  // 단일 필드 검증 (동기 → 비동기 순서)
  // - 비동기 검증은 레이스 컨디션 방지를 위해 token을 사용한다.
  //   (검증 요청이 겹칠 때, 마지막 요청만 결과를 반영)
  const validateField = useCallback(
    async (name, overrideValue) => {
      const currentValue = overrideValue !== undefined ? overrideValue : values[name];
      const syncValidator = validators[name];
      const asyncValidator = asyncValidators[name];

      // 동기 검증
      let syncError = null;
      if (typeof syncValidator === 'function') {
        syncError = syncValidator(currentValue, values);
      }
      if (syncError) {
        setFieldError(name, syncError);
        return false;
      }

      // 비동기 검증 (레이스 컨디션 방지 토큰)
      if (typeof asyncValidator === 'function') {
        const token = (validationTokenRef.current[name] || 0) + 1;
        validationTokenRef.current[name] = token;
        try {
          const asyncError = await asyncValidator(currentValue, values);
          if (validationTokenRef.current[name] === token) {
            setFieldError(name, asyncError || null);
          }
          return !asyncError;
        } catch {
          if (validationTokenRef.current[name] === token) {
            setFieldError(name, '검증 중 오류가 발생했습니다.');
          }
          return false;
        }
      } else {
        // 비동기 검증이 없을 경우 에러 정리
        setFieldError(name, null);
      }
      return true;
    },
    [values, validators, asyncValidators, setFieldError]
  );

  // 전체 폼 검증
  // - 모든 필드에 대해 validateField를 호출하고, 모두 통과하면 true
  const validateForm = useCallback(async () => {
    const names = Object.keys(values ?? {});
    const results = await Promise.all(names.map((n) => validateField(n)));
    return results.every(Boolean);
  }, [values, validateField]);

  // 변경 핸들러
  // - <input> onChange에 연결할 수 있는 핸들러를 생성한다.
  // - checkbox는 checked, 그 외는 value를 읽어온다.
  const handleChange = useCallback(
    (name) => (e) => {
      const next = e?.target?.type === 'checkbox' ? e.target.checked : (e?.target?.value ?? e);
      setValue(name, next);
      if (validateOnChange) {
        validateField(name, next);
      }
    },
    [setValue, validateOnChange, validateField]
  );

  // 블러 핸들러
  // - <input> onBlur에 연결할 수 있는 핸들러를 생성한다.
  // - validateOnBlur가 true면 blur 시 단일 필드 검증을 수행한다.
  const handleBlur = useCallback(
    (name) => async () => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      if (validateOnBlur) {
        await validateField(name);
      }
    },
    [validateOnBlur, validateField]
  );

  // 제출 핸들러
  // - 버튼/폼의 onClick/onSubmit에 연결할 수 있는 핸들러를 생성한다.
  // - 내부에서 전체 검증(validateForm)을 먼저 수행하고, 통과 시 onSubmit을 호출한다.
  // - fn 인자를 전달하면 해당 함수를 우선 사용하고, 없으면 options.onSubmit을 사용한다.
  const handleSubmit = useCallback(
    (fn) => async (e) => {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
      setAllTouched();
      const ok = await validateForm();
      if (!ok) return;
      try {
        setSubmitting(true);
        const submit = fn || onSubmit;
        if (typeof submit === 'function') {
          await submit(values);
        }
      } finally {
        setSubmitting(false);
      }
    },
    [validateForm, onSubmit, values, setAllTouched]
  );

  // 간편 바인딩
  // - Input에 그대로 펼쳐서(...form.bind('name')) 전달할 수 있다.
  // - { value, onChange, onBlur, name }를 제공한다.
  const bind = useCallback(
    (name) => ({
      value: values[name] ?? '',
      onChange: handleChange(name),
      onBlur: handleBlur(name),
      name,
    }),
    [values, handleChange, handleBlur]
  );

  // 폼 초기화
  // - 입력값/에러/touched/submitting을 초기 상태로 되돌린다.
  const reset = useCallback(() => {
    setValues(initialRef.current);
    setErrors({});
    setTouched({});
    setSubmitting(false);
  }, []);

  const api = {
    values,
    errors,
    touched,
    submitting,
    isDirty,
    isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    bind,
    setValue,
    setValues,
    reset,
    validateField,
    validateForm,
    clearError,
    setFieldError,
  };

  return api;
}
