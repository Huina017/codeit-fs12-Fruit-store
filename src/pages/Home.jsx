// TODO 5: props를 받아서 과일 목록을 렌더링하세요
//         - fruits: 전체 과일 배열
//         - onAddToCart: 장바구니 추가 함수
const Home = ({ fruits, addToCart }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>과일 목록</h2>
      {/* TODO: fruits 배열을 map으로 순회하며 과일 카드를 렌더링하세요 */}
      {/* 각 카드에는 이모지, 이름, 가격, "장바구니 담기" 버튼이 있어야 합니다 */}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {fruits.map((fruit) => (
          <div
            key={fruit.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "16px",
              width: "150px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "40px" }}>{fruit.emoji}</div>
            <h3>{fruit.name}</h3>
            <p>{fruit.price}원</p>

            <button
              onClick={() => addToCart(fruit)}
              style={{
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              장바구니 담기
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
