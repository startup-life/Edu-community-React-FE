import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

function BoardViewPage() {
  const { id } = useParams(); // URL의 :id 파라미터를 가져옴
  const [boardData, setBoardData] = useState(null);

  useEffect(() => {
    // TODO: API 호출로 게시글 데이터 가져오기
    console.log('게시글 ID:', id);
  }, [id]);

  return (
    <div>
      <h1>Board View Page</h1>
      <p>게시글 ID: {id}</p>
      {/* 여기에 게시글 상세 내용 표시 */}
    </div>
  );
}

export default BoardViewPage;
