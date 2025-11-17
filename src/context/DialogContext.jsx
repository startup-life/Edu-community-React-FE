import { createContext, useCallback, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';

// DialogContext
// - 전역 alert/confirm 다이얼로그를 Portal로 렌더링하기 위한 컨텍스트
// - 초보자도 쉽게 사용할 수 있도록 간단한 API(alert, confirm)를 제공한다.
export const DialogContext = createContext(null);

function ensurePortalRoot(id = 'modal-root') {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    document.body.appendChild(el);
  }
  return el;
}

export function DialogProvider({ children }) {
  const [dialog, setDialog] = useState({
    open: false,
    type: null, // 'alert' | 'confirm'
    title: '',
    message: '',
    okText: '확인',
    cancelText: '취소',
    resolve: null,
  });

  // alert: 확인만 있는 다이얼로그
  const alert = useCallback(({ title = '알림', message = '', okText = '확인' } = {}) => {
    return new Promise((resolve) => {
      setDialog({
        open: true,
        type: 'alert',
        title,
        message,
        okText,
        cancelText: '취소',
        resolve,
      });
    });
  }, []);

  // confirm: 확인/취소가 있는 다이얼로그 (boolean 반환)
  const confirm = useCallback(
    ({ title = '확인', message = '', okText = '확인', cancelText = '취소' } = {}) => {
      return new Promise((resolve) => {
        setDialog({
          open: true,
          type: 'confirm',
          title,
          message,
          okText,
          cancelText,
          resolve,
        });
      });
    },
    []
  );

  const close = useCallback(() => {
    setDialog((d) => ({ ...d, open: false }));
  }, []);

  const onOK = useCallback(() => {
    if (typeof dialog.resolve === 'function') {
      dialog.resolve(dialog.type === 'confirm' ? true : undefined);
    }
    close();
  }, [dialog, close]);

  const onCancel = useCallback(() => {
    if (typeof dialog.resolve === 'function') {
      dialog.resolve(false);
    }
    close();
  }, [dialog, close]);

  const value = useMemo(() => ({ alert, confirm }), [alert, confirm]);

  const modalRoot = typeof window !== 'undefined' ? ensurePortalRoot('modal-root') : null;

  return (
    <DialogContext.Provider value={value}>
      {children}
      {/* 포털로 전역 다이얼로그 렌더 */}
      {modalRoot &&
        dialog.open &&
        createPortal(
          <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]"
            role="dialog"
            aria-modal="true"
          >
            <div className="bg-white rounded-lg shadow-xl w-[min(92vw,420px)] max-w-md">
              {/* 헤더 */}
              <div className="px-5 py-4 border-b border-gray-200">
                <h3 className="text-lg font-bold text-black">{dialog.title}</h3>
              </div>
              {/* 본문 */}
              <div className="px-5 py-4">
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{dialog.message}</p>
              </div>
              {/* 푸터 버튼 영역 */}
              <div className="px-5 py-3 border-t border-gray-200 flex gap-2 justify-end">
                {dialog.type === 'confirm' && (
                  <button
                    onClick={onCancel}
                    className="px-3 py-1.5 text-sm rounded border border-gray-300 bg-white text-gray-700"
                  >
                    {dialog.cancelText}
                  </button>
                )}
                <button
                  onClick={onOK}
                  className="px-3 py-1.5 text-sm rounded bg-blue-600 text-white"
                >
                  {dialog.okText}
                </button>
              </div>
            </div>
          </div>,
          modalRoot
        )}
    </DialogContext.Provider>
  );
}


