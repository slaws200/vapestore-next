export default function Fog() {
  return (
    <div className="fog" aria-hidden="true">
      <div className="fog__layer fog__layer--slow" />
      <div className="fog__layer fog__layer--fast" />
    </div>
  );
}
