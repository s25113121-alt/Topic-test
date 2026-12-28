function SpotCard(props) {
  return (
    <div className="card">
      <h2>{props.title}</h2>
      <p>分類：{props.region}（{props.city}）</p>
      <p>{props.description}</p>
    </div>
  );
}

export default SpotCard;