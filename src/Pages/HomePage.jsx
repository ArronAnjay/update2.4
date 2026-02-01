import React, { useEffect } from "react";
import Home from "./Home";
import Carousel from "./Gallery";
import FullWidthTabs from "./Tabs";
import Footer from "./Footer";
import SplitScreen from "./Vidio";
import Chat from "../components/ChatAnonim";
import PageLayout from "./Anggota/PageLayout"
import AnggotaKelasHeader from "./Anggota/AnggotaKelasHeader"
import InfoCards from "./Anggota/InfoCards"
import MembersSection from "./Anggota/MembersSection"
import Pagination from "./Anggota/Pagination"
import { members } from "./data/members"
import { usePagination } from "./Anggota/data/usePagination"
import "../index.css"
import "./animasi.css"
import PrestationPage from "../prestasi/prestasi"
import "./animasi"
import Aos from 'aos'
import 'aos/dist/aos.css'


function HomePage() {

     const { currentPage, totalPages, currentItems, handlePrevious, handleNext, handlePageClick } = usePagination(
    members,
    6,)
        useEffect(()=> {
        Aos.init();
    }, [])
  
return (
  
    <>
    <Home />
    <Carousel />
    <section id="SplitScreen" className="" data-aos="fade-up" data-aos-duration="1200">
        <SplitScreen />
    </section>


<div>
    <FullWidthTabs />
    </div>

<div className="A">
<PageLayout className="anggota" id="A">
      <AnggotaKelasHeader />

      <div id="A" className=" mt-16 mb-16">
        <InfoCards />
      </div>
      <div className="" data-aos="fade-up" data-aos-duration="1200"> 
      <MembersSection members={currentItems} />
      
      
      <div className=" mt-16 flex justify-center"
      >
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onPageClick={handlePageClick}
        />
      </div>
      </div>
      
    </PageLayout>
    </div>

    <div className="p1">{'\u00A0'}</div>
    <div className="p1 margin-right: 10px;">{' '.repeat(10)} {'\u00A0'}</div>
    <div className="B" data-aos="fade-up" data-aos-duration="1200" >
   
    </div>

{'\u00A0'}
<div className="p1">{'\u00A0'}</div>
<div>{'\u00A0'}</div>
<div className="p1 margin-right: 10px;">{' '.repeat(10)} {'\u00A0'}</div>


    <div id="Mesh1"></div>
    <div
        className="lg:mx-[12%] lg:mt-[-5rem] lg:mb-20 hidden lg:block"
        id="ChatAnonim_lg"
        data-aos="fade-up"
        data-aos-duration="1200"
    >
        <Chat />
    </div>
<Footer />
    </>
);
}

export default HomePage;
