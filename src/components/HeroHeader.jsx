import React from 'react'

export default function HeroHeader({ title, breadcrumbs }) {
  return (
    <div className="container-fluid pb-5 bg-primary hero-header">
      <div className="container py-5">
        <div className="row g-3 align-items-center">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-1 mb-0 animated slideInLeft">{title}</h1>
          </div>
          <div className="col-lg-6 animated slideInRight">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center justify-content-lg-end mb-0">
                {breadcrumbs.map((item, index) => (
                  <li key={index} className={item.active ? "breadcrumb-item text-secondary active" : "breadcrumb-item"}>
                    {item.active ? (
                      <span aria-current="page">{item.label}</span>
                    ) : (
                      <a className="text-primary" href={item.href}>{item.label}</a>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
