// TODO 6: props를 받아서 장바구니 목록을 렌더링하세요
//         - cart: 장바구니에 담긴 과일 배열
//         - onRemoveFromCart: 장바구니 제거 함수
const About = ({ cart, removeFromCart }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>장바구니</h2>
      {/* TODO: cart 배열을 map으로 순회하며 장바구니 아이템을 렌더링하세요 */}
      {/* 각 아이템에는 이모지, 이름, 가격, "제거" 버튼이 있어야 합니다 */}
      {/* 장바구니가 비어있으면 "장바구니가 비어있습니다" 메시지를 보여주세요 */}
      {cart.length === 0 ? (
        <p>장바구니가 비어있습니다</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {cart.map((fruit) => (
            <div
              key={fruit.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "12px 16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "30px" }}>{fruit.emoji}</span>
                <span>{fruit.name}</span>
                <span>{fruit.price}원</span>
              </div>

              <button
                onClick={() => removeFromCart(fruit.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                제거
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default About;
