import TransitionLink from "./TransitionLink";

export default function NavBar() {
  return (
    <div className="nav">
      <div className="logo">
        <TransitionLink className="nav-link" href="/">Codegrid</TransitionLink>
      </div>
      <div className="nav-links">
        <div className="nav-item">
          <TransitionLink className="nav-link" href="/">Home</TransitionLink>
        </div>
        <div className="nav-item">
          <TransitionLink className="nav-link" href="/about">About</TransitionLink>
        </div>
        <div className="nav-item">
          <TransitionLink className="nav-link" href="/contact">Contact</TransitionLink>
        </div>
      </div>
    </div>
  );
}
