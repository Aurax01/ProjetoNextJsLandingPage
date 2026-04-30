import Image from "next/image";
import airplanerSvg from "./assets/airplaner.svg" 
import logoSvg from "./assets/logo.svg" 

export default function Home() {
  return (
   
      <main>
      <section className="w-full h-screen flex flex-col items-center max-w-7xl justify-between mx-auto "     >
        <nav className="w-full h-screen flex items-center justify-between mx-auto">
        <Image className="h-9 w-9" src={logoSvg} alt="logo da airplaner" />
        </nav>
        <div className="items-center flex justify-between w-full"> 
          <div>
          <h1 className="text-left font-bold text-7xl">Sua <br/> próxima <br/> viagem <br/> mais <br/> <span className="text-fuchsia-500"> eficiente</span>.</h1>
        </div>
        <Image
        className="max-w-1xl" 
         width={680}
         height={680}
        src={airplanerSvg} 
        alt="Avião dando a volta no mundo">

        </Image>
        </div>
      </section>

      </main>
    
  );
}
