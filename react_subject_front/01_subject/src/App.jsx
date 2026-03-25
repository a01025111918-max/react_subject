import { Link } from "react-router-dom";
import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [subject, setSubject] = useState([]); //강의 목록
  const [keyword, setKeyword] = useState(""); //검색어
  const [order, setOrder] = useState(1); // 1:내림차순/2:오름차순
  const [category, setCategory] = useState(1); //1,2,3 또는 null
  const [level, setLevel] = useState(1); //1,2,3 또는 null

  //서버에서 강의 목록 가져오기
  //이 함수에서 기능 로직을 다짜고 아래 함수들에게 로직 전달하게 설계
  const fetchSubjects = () => {
    const params = { keyword: keyword || null, order };
    if (category) params.category = category; //카테고리 추가
    if (level) params.level = level; // 난이도 추가

    axios
      .get(`http://localhost:8989/subjects`, {
        params,
        // param속성을 사용해서 자동으로 Axios가 알아서 쿼리 스트링으로 바꿔서 URL 뒤에 붙여주는 설정
        //시간이 없어서 치트키를 썼습니다. 이해해주십시오. 강사님!!
      })
      .then((response) => {
        setSubject(response.data);
      })
      .catch((error) => {
        console.error("강의 조회 실패", error);
      });
  };

  // 각 함수에 fetchSubjects();함수를 적용 !!
  // 초기 로딩 시 전체 조회

  useEffect(() => {
    fetchSubjects();
  }, [keyword, order, category, level]);

  // 검색 버튼 클릭 시
  const handleSearch = () => {
    fetchSubjects();
  };

  // 카테고리 버튼 클릭 시 상태 변경
  const handleCategory = (cat) => {
    setCategory(cat);
  };

  // 초급 중급 버튼 클릭 시 상태변경

  const clickLevel = (lvl) => {
    setLevel(lvl);
  };

  return (
    <div>
      {/* ================= Header ================= */}
      <header className="header">
        <div className="site_logo">
          <Link to="/">SUBJECT</Link>
        </div>
      </header>

      {/* ================= Main ================= */}
      <main className="content">
        <h3>강의 목록</h3>

        {/* 검색창 */}
        <div className="search_wrap">
          <input
            type="text"
            placeholder="강의명 검색"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button onClick={handleSearch}>검색</button>
        </div>

        <div className=" fetchSubject">
          <button
            onClick={() => {
              setOrder(1);
              fetchSubjects();
            }}
            className={order === 1 ? "active" : ""}
          >
            최신순
          </button>
          <button
            onClick={() => {
              setOrder(2);
              fetchSubjects();
            }}
            className={order === 2 ? "active" : ""}
          >
            오래된순
          </button>
        </div>

        {/* 카테고리 필터 */}
        <div className="handleCategory">
          <button
            onClick={() => handleCategory(null)}
            className={category === null ? "active" : ""}
          >
            전체
          </button>
          <button
            onClick={() => handleCategory(1)}
            className={category === 1 ? "active" : ""}
          >
            백엔드
          </button>
          <button
            onClick={() => handleCategory(2)}
            className={category === 2 ? "active" : ""}
          >
            프론트엔드
          </button>
          <button
            onClick={() => handleCategory(3)}
            className={category === 3 ? "active" : ""}
          >
            DB
          </button>
        </div>

        <div className="level-filter">
          <button
            onClick={() => clickLevel(null)}
            className={level === null ? "active" : ""}
          >
            전체
          </button>
          <button
            onClick={() => clickLevel(1)}
            className={level === 1 ? "active" : ""}
          >
            초급
          </button>
          <button
            onClick={() => clickLevel(2)}
            className={level === 2 ? "active" : ""}
          >
            중급
          </button>
          <button
            onClick={() => clickLevel(3)}
            className={level === 3 ? "active" : ""}
          >
            고급
          </button>
        </div>

        {/* 리스트 헤더 */}
        <ul className="board-list-ul title-ul">
          <li className="no-li">번호</li>
          <li className="title-li">강의명</li>
          <li className="writer-li">강사</li>
          <li className="category-li">분류</li>
          <li className="level-li">난이도</li>
          <li className="count-li">정원</li>
        </ul>

        {/* 리스트 데이터 */}
        {subject.map((sub, index) => (
          <ul className="board-list-ul" key={`${sub.subjectNo}-${index}`}>
            {/* subject_no */}
            <li className="no-li">{sub.subjectNo}</li>

            {/* subject_title */}
            <li className="title-li">{sub.subjectTitle}</li>

            {/* subject_instructor */}
            <li className="writer-li">{sub.subjectInstructor}</li>

            {/* subject_category */}
            <li className="category-li">
              {sub.subjectCategory === 1 && "백엔드"}
              {sub.subjectCategory === 2 && "프론트엔드"}
              {sub.subjectCategory === 3 && "DB"}
            </li>

            {/* subject_level */}
            <li className="level-li">
              {sub.subjectLevel === 1 && "초급"}
              {sub.subjectLevel === 2 && "중급"}
              {sub.subjectLevel === 3 && "고급"}
            </li>

            {/* subject_count */}
            <li className="count-li">{sub.subjectCount}</li>
          </ul>
        ))}
      </main>

      {/* ================= Footer ================= */}
      <footer className="footer_wrap">
        <div className="page_title">
          <ul className="main_footer">
            <li className="info_footer">교육업체명: KH정보교육원</li>
            <li className="info_footer">주소: 경기도 안양시 xxx</li>
            <li className="info_footer">전화번호: 010-2511-xxxx</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;
