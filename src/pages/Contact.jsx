// TODO 7: props를 받아서 주문 요약을 렌더링하세요
//         - cart: 장바구니에 담긴 과일 배열
const Contact = ({ cart }) => {
  const totalPrice = cart.reduce((sum, fruit) => sum + fruit.price, 0);
  const totalCount = cart.length;

  return (
    <div style={{ padding: "20px" }}>
      <h2>주문 요약</h2>
      {/* TODO: 장바구니에 담긴 과일의 총 개수와 총 가격을 보여주세요 */}
      {/* 장바구니가 비어있으면 "장바구니에 담긴 상품이 없습니다" 메시지를 보여주세요 */}
      {cart.length === 0 ? (
        <p>장바구니에 담긴 상품이 없습니다</p>
      ) : (
        <div>
          <p style={{ color: "red" }}>총 상품 개수: {totalCount}개</p>
          <p style={{ color: "blue" }}>총 가격: {totalPrice}원</p>
        </div>
      )}
    </div>
  );
};

export default Contact;
