import React, { useEffect, useState } from "react";
const Banner = () => {
  const initialtime = 5 * 60 * 60;
  const [timeleft, settimeleft] = useState(()=>{
    const storeTime=localStorage.getItem('remainingtime')
    return storeTime && parseInt(storeTime,10)>0 ? parseInt(storeTime,10):initialtime
  });

  const formatTime = (time) => {
    useEffect(() => {
      if(timeleft<=0)return;

      const timer = setInterval(() => {

        settimeleft((prev) => {
          if(prev<=1){

            clearInterval(timer)
                      localStorage.setItem("remainingtime", 0)

            
            return 0
          }
          const remainingTime = prev - 1;
          localStorage.setItem("remainingtime", remainingTime)
          return remainingTime;
        });
      }, 1000);


      return ()=>clearInterval(timer)
    }, [timeleft]);
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);

    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  };

  const { hours, minutes, seconds } = formatTime(timeleft);
  return (
    <section
      className="h-[60vh] mt-[14vh] bg-cover bg-top"
      style={{ backgroundImage: "url('/banner.jpg')" }}
    >
      <div className="max-w-[1100px] flex justify-center flex-col h-100 gap-3 mx-auto px-12">
        <h1 className="text-red-600 text-9xl uppercase font-bold tracking-tight lg:text-7xl ">
          Big Sale
        </h1>
        <h2 className="text-zinc-800 text-3xl ">
          Up to 50% OFF - Limited Time Only
        </h2>
        <div className="text-6xl font-bold text-zinc-800 flex gap-x-3 mt-5 ">
          <span className="text-white bg-zinc-800 p-3">{hours}</span>:
          <span className="text-white bg-zinc-800 p-3">{minutes}</span>:
          <span className="text-white bg-zinc-800 p-3">{seconds}</span>
        </div>
      </div>
    </section>
  );
};

export default Banner;
