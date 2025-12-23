export default function Modal({ img, close }) {
  return (
    <div
      className="modal d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      onClick={close}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <img src={img} className="w-100 rounded" />
      </div>
    </div>
  );
}
