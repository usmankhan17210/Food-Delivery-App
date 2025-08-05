import React from 'react'
import { Container,Row, Col } from 'react-bootstrap'
import Burger from '../assets/hero-2.png'
import { Link } from 'react-router-dom'
const Section1 = () => {
  return (
    <section className='hero_section'>
        <Container>
            <Row>
                <Col lg={7} className='mb-5 mb-lg-0'>
                    <div className='position-relative'>
                        <img src={Burger} className='img-fluid' alt='Food Delivery Hero' />
                        <div className='price_badge'>
                            <div className='badge_text'>
                                <h4 className='h4_xs'>Only</h4>
                                <h4 className='h3_lg'>$6.99</h4>
                            </div>
                        </div>
                    </div>
                </Col>

                <Col lg={5} className=''>
                    <div className='hero_text text-center'>
                        <h1 className='text-white'>New Burger</h1>
                        <h2 className='text-white'>with Onion</h2>
                        <p className='text-white pt-2 pb-4'>Feugiat primis ligula risus auctor laoreet augue egestas mauris
                        viverra tortor in iaculis pretium at magna mauris ipsum primis
                        rhoncus feugiat</p>
                    </div>
                    <Link to="/" className='btn order_now' id='btnow'>Order Now</Link>
                </Col>
            </Row>
        </Container>
    </section>
  )
}

export default Section1