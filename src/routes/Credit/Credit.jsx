import React, { useEffect, useRef } from 'react';
import './Credit.css'; // css

const Credit = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    const playVideo = async () => {
      try {
        if (video) {
          video.muted = false;
          await video.play();
          console.log('Video is playing');
        }
      } catch (error) {
        console.error('Video playback failed:', error);
      }
    };

    // 비디오 자동 재생 시도
    playVideo();
    
  }, []);

  return (
    <div className="credit-page">
      <div className="background-video">
        <video 
          ref={videoRef}
          autoPlay
          loop
          playsInline
          className="video-background"
        >
          <source src="/degreeshow/2024/img/credit/credit-30.webm" type="video/mp4" />
        </video>
      </div>

      <div className="overlay"></div>

      <span className='left_span'>
        Kaywon University
        <br />Of Art&Design
      </span>
      <span className='right_span'>
        Digital Media Design
      </span>

      <div className="content">
        <img className='BE_logo' src='/degreeshow/2024/img/credit/BE_logo.svg' alt='logo' />

        <p className='logo_txt'>
          계원예술대학교 디지털미디어디자인과 졸업전시회
          <br />Delight Insight 2024 : BE [biː]
        </p>

        <div className='staff-list'>
          <img className='staff-logo' src='/degreeshow/2024/img/credit/staff.svg' alt='logo' />
          <table className='staff-member'>
            <tbody>
              <tr>
                <td className='team'>졸업전시 위원장</td>
                <td className='member-list'>김정우</td>
              </tr>
              <tr>
                <td className='team'>전공심화 위원장</td>
                <td className='member-list'>류{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}민</td>
              </tr>
              <tr>
                <td className='team'>총무</td>
                <td className='member-list'>장성경</td>
              </tr>
              <tr>
                <td className='team'>브랜딩팀</td>
                <td className='member-list'>이민서 김재림 김동건 한정원 이용준 류소은</td>
              </tr>
              <tr className='row-2-tr'>
                <td className='team row-2'>전시팀</td>
                <td className='member-list'>김연우 주재훈 이민서 구본주 권혁민 최지예
                  <br />정연수 박천무 정다현 김정준 이{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}준 김노은</td>
              </tr>
              <tr className='row-2-tr'>
                <td className='team row-2'>홍보팀</td>
                <td className='member-list'>이민서 김재림 김동건 한정원 이용준 류소은
                  <br />박유민 이유진 장동해</td>
              </tr>
              <tr className='row-2-tr'>
                <td className='team row-2'>영상팀</td>
                <td className='member-list'>배슬민 이나라 김문환 강사랑 김예지 김지현
                  <br />박{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}린 문민경 조민서</td>
              </tr>
              <tr className='row-2-tr'>
                <td className='team row-2'>오프닝팀</td>
                <td className='member-list'>황민지 김예은 노윤주 김영은 유예은 최예준
                  <br />임서현 김예원</td>
              </tr>
              <tr>
                <td className='team'>하드웨어팀</td>
                <td className='member-list'>노현수 박주연 박수흠</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='branding-list'>
          <img className='branding-logo' src='/degreeshow/2024/img/credit/branding.svg' alt='logo' />
          <table className='branding-member'>
            <tbody>
              <tr>
                <td className='team'>BE [biː]</td>
                <td className='member-list'>이민서 김재림 김동건 한정원 이용준 류소은</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='dmd-list'>
          <img className='dmd-logo' src='/degreeshow/2024/img/credit/dmd.svg' alt='logo' />
          <table className='dmd-member'>
            <tbody>
              <tr>
                <td className='team'>KONOW</td>
                <td className='member-list'>김예은 정고은 한승연 남경륜 양수진 이수빈</td>
              </tr>
              <tr>
                <td className='team'>오라궁</td>
                <td className='member-list'>전진희 여정연 조윤솔 신태연 노현수 한현주</td>
              </tr>
              <tr>
                <td className='team'>플마</td>
                <td className='member-list'>권규린 박소정 서연우 임승현 이경진 정해린</td>
              </tr>
              <tr>
                <td className='team'>사다리</td>
                <td className='member-list'>황민지 송하림 김선경 김현지 김서현</td>
              </tr>
              <tr>
                <td className='team'>큐렌디</td>
                <td className='member-list'>전{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}원 박유민 이재영 오{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}준 이혜수</td>
              </tr>
              <tr>
                <td className='team'>FIZZ</td>
                <td className='member-list'>표현지 이지윤 박수연 이수지 김수아</td>
              </tr>
              <tr>
                <td className='team'>책식주의자</td>
                <td className='member-list'>김채린 조하은 김소현 노은주 최아영 이화정</td>
              </tr>
              <tr>
                <td className='team'>잇토피아</td>
                <td className='member-list'>구본주 김주아 박주연 김하늬 신찬희 김휘재</td>
              </tr>
              <tr>
                <td className='team'>All'light</td>
                <td className='member-list'>문서현 권나현 박해진 이수진 임예현 김민찬</td>
              </tr>
              <tr>
                <td className='team'>E.S.C</td>
                <td className='member-list'>심민지 김연우 문휘현 이다움 이성윤 주재훈</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='newmedia-list'>
          <img className='newmedia-logo' src='/degreeshow/2024/img/credit/newmedia.svg' alt='logo' />
          <table className='newmedia-member'>
            <tbody>
              <tr className='row-2-tr'>
                <td className='team row-2'>별빛나무</td>
                <td className='member-list'>박수흔 강서연 배솔민 채민희 이승연 김민정
                  <br />장아영</td>
              </tr>
              <tr>
                <td className='team'>고! 고! 하트</td>
                <td className='member-list'>이현희 서종화 장소현 한서연 김서현 박지현</td>
              </tr>
              <tr className='row-2-tr'>
                <td className='team row-2'>BIG BROTHER WATCHING YOU</td>
                <td className='member-list'>김규린 김정우 이나림 김민채 구은빈 이정민
                  <br />장성경</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='video-list'>
          <img className='video-logo' src='/degreeshow/2024/img/credit/video.svg' alt='logo' />
          <table className='video-member'>
            <tbody>
              <tr>
                <td className='team'>GLITCH</td>
                <td className='member-list'>김민정 박주성 남예은 이태민 박은찬</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='dmd-4-list'>
          <img className='dmd-4-logo' src='/degreeshow/2024/img/credit/dmd-4.svg' alt='logo' />
          <table className='dmd-4-member'>
            <tbody>
              <tr>
                <td className='team'>오운</td>
                <td className='member-list'>김민서 신서영 허준혁</td>
              </tr>
              <tr>
                <td className='team'>클립</td>
                <td className='member-list'>민사랑 신희정 최윤정</td>
              </tr>
              <tr>
                <td className='team'>그루브즈</td>
                <td className='member-list'>김예원</td>
              </tr>
              <tr>
                <td className='team'>도드림</td>
                <td className='member-list'>류{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}민 김주희</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='newmedia-4-list'>
          <img className='newmedia-4-logo' src='/degreeshow/2024/img/credit/newmedia-4.svg' alt='logo' />
          <table className='newmedia-4-member'>
            <tbody>
              <tr>
                <td className='team'>모꼬지</td>
                <td className='member-list'>한영빈 우연수 김나연</td>
              </tr>
              <tr>
                <td className='team'>윤슬</td>
                <td className='member-list'>김유진 노현희 박세림</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 명예 개발자 : 유진(코딩을 도와준 졸업생) */}

        <img className='kaywon_logo' src='/degreeshow/2024/img/credit/kaywon_logo.svg' alt='logo' />
      </div>
    </div>
  );
};

export default Credit;