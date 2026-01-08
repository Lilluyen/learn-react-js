import './App.css'
import demoPic from './assets/img/demo.png';

let today = new Date().toLocaleDateString();
let time = new Date().toLocaleTimeString();

const welcome = ['Chào mừng bạn đến với ReactJS', 'Hôm nay là một ngày đẹp trời', 'Chúc bạn học tập tốt!'];

const randomIndex = Math.floor(Math.random() * welcome.length);




function Header() {
  return (
    <>
      <h1>{welcome[randomIndex]}</h1>
      <p>
        Hôm nay là <strong>{today}</strong>. Thời gian hiện tại là <strong>{time}</strong>
      </p>
    </>
  )
}


const name = 'Luyến';
const isLogedIn = true; 
const person = {
  name : 'Luyến',
  age : 21
}

const DynamicValue = () => {
  return (
    <>
      <h2>Xin chào {name}!</h2>
      <p>Kết quả {1+4*6}</p>
      <p>Bạn {isLogedIn ? 'đã đăng nhập' : 'chưa đăng nhập'}</p>
      <p>{person.name} năm nay {person.age} tuổi</p>
      <img src={demoPic} alt="" />
    </>
  )
}



function App() {

  return (
    <>
      <Header />
      <DynamicValue />
    </>
  )
}

export default App
