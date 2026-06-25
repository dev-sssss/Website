import './MobileMenuButton.css';

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <div 
      className="button-box" 
      onClick={onClick}
      style={{ transform: 'scale(0.30)', transformOrigin: 'center center' }}
    >
      <div className="touch left"></div>
      <div className="touch middle"></div>
      <div className="touch right"></div>
      
      <div className="button">
        <div className="icon"></div>
      </div>
      <div className="button">
        <div className="icon"></div>
      </div>
      <div className="button">
        <div className="icon"></div>
      </div>
    </div>
  );
}
