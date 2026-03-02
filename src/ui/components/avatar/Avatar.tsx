import Image from "next/image";
import "./avatar.scss"
export default function Avatar() {
  return (
      
          <div >
            <Image className="avatar-image"
            src="https://i.ibb.co/m5QSqRgr/Whats-App-Image-2026-03-02-at-11-30-43.jpg"
            alt="Logo"
            width={32}
            height={32}
          />       
          </div>
          
  );
}