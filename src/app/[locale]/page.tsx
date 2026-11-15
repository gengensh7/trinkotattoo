import { Presentation } from "./_ui/presentation/Presentation";
import { About } from "./_ui/About";
import { Price } from "./_ui/Price";
import { Course } from "./_ui/Course";
import { Correction } from "./_ui/Correction";
import { Location } from "./_ui/Location";
import { Reviews } from "./_ui/Reviews";
import { Portfolio } from "./_ui/portfolio/Portfolio";

export default function Page() {
  return (
    <>
      <Presentation />
      <About />
      <Price />
      <Course />
      <Correction />
      <Location />
      <Reviews />
      <Portfolio />
    </>
  );
}
