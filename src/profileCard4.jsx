import './profileCard4.css';
import proImg from './assets/myPhoto.jpeg';

function ProfileCard4() {
  return (
    <div className='cardContainer'>
      <div className='topShape'></div>

      <div className='companySection'>
        <div className='logo'>C</div>

        <div>
          <h2>COMPANY</h2>
          <p>Your Slogan Here</p>
        </div>
      </div>

      <div className='imageSection'>
        <div className='yellowBox top'></div>
        <div className='yellowBox bottom'></div>

        <div className='imageCard'>
          <img src={proImg} alt='Dave Virtue' />
        </div>
      </div>

      <div className='nameSection'>
        <h1>Dave Virtue</h1>
        <h3>WEB DEVELOPER</h3>
      </div>

      <div className='details'>
        <div>
          <span>ID</span>
          <p>BB6789A06783</p>
        </div>

        <div>
          <span>DOB</span>
          <p>20/01/2001</p>
        </div>

        <div>
          <span>PH</span>
          <p>+234 810 000 0000</p>
        </div>

        <div>
          <span>Nationality</span>
          <p>Nigerian</p>
        </div>
      </div>

      <div className='bottomShape'></div>
    </div>
  );
}

export default ProfileCard4;