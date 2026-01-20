import React from 'react'
import PropTypes from 'prop-types'
import './Navbar.css';
// import {  Link } from 'react-router-dom';
export default function Navbar(props) {
  return (
    //   <nav className={`navbar navbar-expand-lg bg-${props.mode} navbar-${props.mode}`}>
//        <nav  className={`navbar navbar-expand-lg navbar-${props.mode === 'dark' ? 'dark' : 'light'}`}
//   style={{ backgroundColor: props.redMode ? '#b30000' : props.mode === 'dark' ? '#212529' : '#f8f9fa' }}>
        <nav  className={`navbar navbar-expand-lg  ${props.redMode ? 'red-mode' : props.mode === 'dark' ? 'dark-mode' : 'light-mode'}`} border-bottom border-2>

        <div className="container-fluid">
            <a className="navbar-brand nav-link" href="#">{props.title}</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/">Home</a>
                </li>
                {/* <li className="nav-item">
                <a className="nav-link" href="/about">{props.aboutText}</a>
                </li> */}
            </ul>
            <div class="form-check form-switch mx-2">
                <input className="form-check-input" type="checkbox" role="switch" id="redModeSwitch" onClick={props.toggleRedMode} />
                <label className={`form-check-label text-${props.redMode?'light':'dark'}`} for="redModeSwitch">Enable Red Mode</label>
             </div>
            <div class="form-check form-switch">
                <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={props.toggleMode} />
                <label className={`form-check-label text-${props.mode==='light'?'dark':'light'}`} for="switchCheckDefault">Enable Dark Mode</label>
             </div>
            </div>
        </div>
        </nav>
  )
}
Navbar.propTypes= { 
    title: PropTypes.string.isRequired,
    aboutText: PropTypes.string.isRequired,
}