import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return <>
  
<nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link className="navbar-brand el" to="#"> News</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav  m-auto mb-lg-0 mo">
          <li className="nav-item">
          <Link className="nav-link el2" aria-current="page" to="general">General</Link>
        </li>
                <li className="nav-item ">
    
          <Link className="nav-link el2" aria-current="page" to="">Business</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link el2 " aria-current="page" to="health">Health</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link el2" aria-current="page" to="science">Science</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link el2" aria-current="page" to="sports">Sports</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link el2" aria-current="page" to="technology">Technology</Link>
        </li>
        
      </ul>
    </div>
  </div>
</nav>

  </>
} 
