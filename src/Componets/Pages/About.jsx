import React from 'react'
import { Link } from 'react-router-dom'
import about_banner1 from '../../assets/about-banner-01.jpg'
import about_banner2 from '../../assets/about-banner-02.jpg'
import about_banner3 from '../../assets/about-banner-03.jpg'
import about_banner4 from '../../assets/about-banner-04.jpg'
import about_banner5 from '../../assets/about-banner-05.png'

function About() {
  return (
    <>
      <div className='Page-section mb-5 text-center'>
        <p className='text-muted'>
          {' '}
          <Link to='/'>Home</Link> / About
        </p>
        <h2 className='fw-bold'>About</h2>
      </div>
      <div className='container my-5 py-5'>
        <div className='row'>
          <div className='col-md-6 mb-4 mb-md-0'>
            <img
              src={about_banner1}
              alt='About Banner 1'
              className='img-fluid w-100 h-100 object-fit-cover'
              style={{ minHeight: '100%' }}
            />
          </div>

          <div className='col-md-6'>
            <div className='row mb-3'>
              <div className='col-12'>
                <img
                  src={about_banner2}
                  alt='About Banner 2'
                  className='img-fluid w-100 object-fit-cover'
                />
              </div>
            </div>
            <div className='row'>
              <div className='col-6'>
                <img
                  src={about_banner3}
                  alt='About Banner 3'
                  className='img-fluid w-100 object-fit-cover'
                />
              </div>
              <div className='col-6'>
                <img
                  src={about_banner4}
                  alt='About Banner 4'
                  className='img-fluid w-100 object-fit-cover'
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='opportunities'>
        <div className='container my-5 py-5'>
          <div className='row align-items-center'>
            <div className='col-xl-6 mb-4 mb-md-0 opportunities_title'>
              <h2 className='mb-3'>
                INSPIRATION, INNOVATION, <br />
                AND OPPORTUNITIES.
              </h2>
              <p className='text-muted mb-4'>
                We are dedicated to bringing you the finest selection of plants
                and gardening solutions. Our mission is to make green living
                accessible and inspiring for everyone.
              </p>
              <div class='accordion' id='businessAccordion'>
                <div class='accordion_item accordion-item border-0'>
                  <h2 class='accordion_header accordion-header'>
                    <button
                      class='accordion-button fw-normal'
                      type='button'
                      data-bs-toggle='collapse'
                      data-bs-target='#collapseOne'
                      style={{ backgroundColor: 'white', boxShadow: 'none' }}
                    >
                      ▴ Business’s vision
                    </button>
                  </h2>
                  <div
                    id='collapseOne'
                    class='accordion-collapse collapse show'
                    data-bs-parent='#businessAccordion'
                  >
                    <div className='accordion-body text-muted'>
                      Our vision is to create a world where every home and
                      workspace is enhanced by the beauty and benefits of
                      plants. We believe that plants not only improve air
                      quality and well-being but also connect us to nature in
                      our increasingly digital world. Through our carefully
                      curated selection and expert guidance, we aim to make
                      plant parenthood accessible and successful for everyone.
                    </div>
                  </div>
                </div>
                <div class='accordion_item border-0'>
                  <h2 class='accordion_header accordion-header'>
                    <button
                      className='accordion-button collapsed fw-normal'
                      type='button'
                      data-bs-toggle='collapse'
                      data-bs-target='#collapseTwo'
                      style={{ backgroundColor: 'white', boxShadow: 'none' }}
                    >
                      ▾ Our mission
                    </button>
                  </h2>
                  <div
                    id='collapseTwo'
                    class='accordion-collapse collapse'
                    data-bs-parent='#businessAccordion'
                  >
                    <div className='accordion-body text-muted'>
                      Our mission is to provide exceptional plants, expert care
                      guidance, and sustainable gardening solutions to help
                      people create thriving green spaces. We are committed to
                      sourcing healthy, high-quality plants and supporting our
                      customers throughout their plant journey with
                      comprehensive care resources and personalized advice.
                    </div>
                  </div>
                </div>

                <div class='accordion_item accordion-item border-0'>
                  <h2 className='accordion_header accordion-header'>
                    <button
                      class='accordion-button fw-normal'
                      type='button'
                      data-bs-toggle='collapse'
                      data-bs-target='#collapseThree'
                      style={{ backgroundColor: 'white', boxShadow: 'none' }}
                    >
                      ▾ Our support
                    </button>
                  </h2>
                  <div
                    id='collapseThree'
                    class='accordion-collapse collapse'
                    data-bs-parent='#businessAccordion'
                  >
                    <div class='accordion-body text-muted'>
                      We provide comprehensive support including plant care
                      guides, troubleshooting assistance, and ongoing
                      maintenance tips. Our expert team is always available to
                      help you succeed with your plants, whether you're a
                      beginner or experienced plant enthusiast. We also offer
                      local delivery, plant health guarantees, and seasonal care
                      recommendations.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-xl-6 text-center'>
              <img src={about_banner5} alt='Idea' className='img-fluid' />
            </div>
          </div>
        </div>
      </div>
      <div className='container my-5 py-5'>
        <div className='row g-4'>
          <div className='col-lg-4'>
            <div className='About_card card text-center border-0'>
              <div className='mb-3'>
                <i className='bi bi-check-square fs-1 text-success'></i>
              </div>
              <h5 className='fw-normal'>SUBMIT A TASK</h5>
              <p className='text-muted'>
                Tell us about your plant needs and space requirements for
                personalized recommendations.
              </p>
            </div>
          </div>

          <div className='col-lg-4'>
            <div className='About_card card text-center border-0'>
              <div className='mb-3'>
                <i className='bi bi-chat-dots fs-1 text-success'></i>
              </div>
              <h5 className='fw-bold'>SEND MESSAGE</h5>
              <p className='text-muted'>
                Get in touch with our plant experts for care advice and support
                questions.
              </p>
            </div>
          </div>

          <div className='col-lg-4'>
            <div className='About_card card text-center border-0'>
              <div className='mb-3'>
                <i className='bi bi-person fs-1 text-success'></i>
              </div>
              <h5 className='fw-bold'>TRUSTED EXPERIENCE</h5>
              <p className='text-muted'>
                Years of expertise in plant care and customer satisfaction with
                guaranteed quality.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className='stats_section text-white text-center py-5 my-3'>
        <div className='container my-5 py-5'>
          <div className='row justify-content-center'>
            <div className='about_col col-6 col-md-3 mb-4 mb-md-0'>
              <h2>18+</h2>
              <p>years</p>
            </div>
            <div className='about_col col-6 col-md-3 mb-4 mb-md-0'>
              <h2>200+</h2>
              <p>Employee</p>
            </div>
            <div className='about_col col-6 col-md-3 mb-4 mb-md-0'>
              <h2>85%</h2>
              <p>Page views</p>
            </div>
            <div className='about_col col-6 col-md-3'>
              <h2>27+</h2>
              <p>Awards</p>
            </div>
          </div>
        </div>
      </div>
      <div className='container my-5 py-5 text-center'>
        <p className='text-muted mb-2'>Contact us</p>
        <h2 className='fw-bold mb-4 text-uppercase'>About Us Info</h2>
        <p className='text-muted mx-auto mb-5' style={{ maxWidth: '600px' }}>
          We're here to help you grow your green family! Whether you have
          questions about plant care, need advice on the best plants for your
          space, or want to learn about our services, don't hesitate to reach
          out to our friendly team.
        </p>
        <a href='#contact' className='contact_btn px-4 py-2'>
          CLICK HERE TO CONTACT US
        </a>
      </div>
    </>
  )
}

export default About
