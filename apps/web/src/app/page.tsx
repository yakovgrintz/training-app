import { redirect } from 'next/navigation';

const HomePage = () => {
  redirect('/dashboard/athlete');
};

export default HomePage;
