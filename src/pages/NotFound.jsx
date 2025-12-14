import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import './NotFound.css';

export default function NotFound(){
  return (
    <div className="notfound-wrapper d-flex align-items-center justify-content-center">
      <div className="notfound-container">
        <DotLottieReact
          className="notfound-lottie"
          style={{ width: '100%', height: 'auto' }}
          src="https://lottie.host/f53da1b6-d1cd-4ad8-aa85-4cacee70480c/YagLN5fHzL.lottie"
          loop
          autoplay
        />
      </div>
    </div>
  );
}