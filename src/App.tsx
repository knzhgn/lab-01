import ProfileCard from './ProfileCard';
import Greeting from './Greeting';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '50px' }}>
      <Greeting />
      <ProfileCard />
    </div>
  );
}

export default App;