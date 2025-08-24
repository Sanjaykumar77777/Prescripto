import Banner from "../components/Banner";
import Header from "../components/Header";
import SpecialityList from "../components/SpecialityList";
import TopDoctors from "../components/TopDoctors";

const Home = () => {
  return (
    <div>
      <Header />
      <SpecialityList />
      <TopDoctors />
      <Banner />
    </div>
  );
};
export default Home;
