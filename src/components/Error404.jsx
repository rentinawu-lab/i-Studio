import React from "react";
import HeroHeader from "./HeroHeader";

export default function Error404() {
  const breadcrumbs = [
    { label: "Home", href: "#!" },
    { label: "Pages", href: "#!" },
    { label: "404 Error", active: true },
  ];

  return (
    <div>
      {/* <!-- Hero Start --> */}
      <HeroHeader title="404 Error" breadcrumbs={breadcrumbs} />

      <div className="container-fluid py-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center py-5">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <i className="bi bi-exclamation-triangle display-1 text-primary"></i>
              <h1 className="display-1">404</h1>
              <h1 className="mb-4">Page Not Found</h1>
              <p className="mb-4">
                We’re sorry, the page you have looked for does not exist in our
                website! Maybe go to our home page or try to use a search?
              </p>
              <a className="btn btn-primary py-3 px-4" href="#!">
                Go Back To Home
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid bg-primary newsletter p-0">
        <div className="container p-0">
          <div className="row g-0 align-items-center">
            <div
              className="col-md-5 ps-lg-0 text-start wow fadeIn"
              data-wow-delay="0.2s"
            >
              <img
                className="img-fluid w-100"
                src="/img/newsletter.jpg"
                alt=""
              />
            </div>
            <div
              className="col-md-7 py-5 newsletter-text wow fadeIn"
              data-wow-delay="0.5s"
            >
              <div className="p-5">
                <h1 className="mb-5">
                  Subscribe the{" "}
                  <span className="text-uppercase text-primary bg-white px-2">
                    Newsletter
                  </span>
                </h1>
                <div className="position-relative w-100 mb-2">
                  <input
                    className="form-control border-0 w-100 ps-4 pe-5"
                    type="text"
                    placeholder="Enter Your Email"
                    style={{ height: "60px" }}
                  />
                  <button
                    type="button"
                    className="btn shadow-none position-absolute top-0 end-0 mt-2 me-2"
                  >
                    <i className="fa fa-paper-plane text-primary fs-4"></i>
                  </button>
                </div>
                <p className="mb-0">Diam sed sed dolor stet amet eirmod</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid bg-dark text-white-50 footer pt-5">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.1s">
              <a href="index.html" className="d-inline-block mb-3">
                <h1 className="text-white">iSTUDIO</h1>
              </a>
              <p className="mb-0">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum et
                tempor sit. Aliqu diam amet diam et eos labore. Clita erat ipsum
                et lorem et sit, sed stet no labore lorem sit. Sanctus clita duo
                justo et tempor
              </p>
            </div>
            <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.3s">
              <h5 className="text-white mb-4">Get In Touch</h5>
              <p>
                <i className="fa fa-map-marker-alt me-3"></i>123 Street, New
                York, USA
              </p>
              <p>
                <i className="fa fa-phone-alt me-3"></i>+012 345 67890
              </p>
              <p>
                <i className="fa fa-envelope me-3"></i>info@example.com
              </p>
              <div className="d-flex pt-2">
                <a
                  className="btn btn-outline-primary btn-square border-2 me-2"
                  href="#!"
                >
                  <i className="fab fa-twitter"></i>
                </a>
                <a
                  className="btn btn-outline-primary btn-square border-2 me-2"
                  href="#!"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  className="btn btn-outline-primary btn-square border-2 me-2"
                  href="#!"
                >
                  <i className="fab fa-youtube"></i>
                </a>
                <a
                  className="btn btn-outline-primary btn-square border-2 me-2"
                  href="#!"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  className="btn btn-outline-primary btn-square border-2 me-2"
                  href="#!"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.5s">
              <h5 className="text-white mb-4">Popular Link</h5>
              <a className="btn btn-link" href="#!">
                About Us
              </a>
              <a className="btn btn-link" href="#!">
                Contact Us
              </a>
              <a className="btn btn-link" href="#!">
                Privacy Policy
              </a>
              <a className="btn btn-link" href="#!">
                Terms & Condition
              </a>
              <a className="btn btn-link" href="#!">
                Career
              </a>
            </div>
            <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.7s">
              <h5 className="text-white mb-4">Our Services</h5>
              <a className="btn btn-link" href="#!">
                Interior Design
              </a>
              <a className="btn btn-link" href="#!">
                Project Planning
              </a>
              <a className="btn btn-link" href="#!">
                Renovation
              </a>
              <a className="btn btn-link" href="#!">
                Implement
              </a>
              <a className="btn btn-link" href="#!">
                Landscape Design
              </a>
            </div>
          </div>
        </div>
        <div className="container wow fadeIn" data-wow-delay="0.1s">
          <div className="copyright">
            <div className="row">
              <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                &copy;{" "}
                <a className="border-bottom" href="#!">
                  Your Site Name
                </a>
                , All Right Reserved. Designed By{" "}
                <a className="border-bottom" href="https://htmlcodex.com">
                  HTML Codex
                </a>
                . Distributed by
                <a
                  className="border-bottom"
                  href="https://themewagon.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  ThemeWagon
                </a>
              </div>
              <div className="col-md-6 text-center text-md-end">
                <div className="footer-menu">
                  <a href="#!">Home</a>
                  <a href="#!">Cookies</a>
                  <a href="#!">Help</a>
                  <a href="#!">FAQs</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#!" className="btn btn-lg btn-primary btn-lg-square back-to-top">
        <i className="bi bi-arrow-up"></i>
      </a>
    </div>
  );
}
