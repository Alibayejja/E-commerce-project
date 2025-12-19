import "./Hero.css";
import heroImg from "../assets/img/hero1.jpeg"; // بدّل الامتداد إلا كان عندك jpg/png

export default function Hero() {
  return (
    <section className="hero">
      <img className="hero__img" src={heroImg} alt="Hero" />
    </section>
  );
}
