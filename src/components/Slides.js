import Carousel from 'react-bootstrap/Carousel';
import picture1 from "../images/hurtownia1.jpeg";
import picture2 from "../images/hurtownia2.jpeg";
import picture3 from "../images/hurtownia3.jpeg";

function Slides() {
    return (
        <Carousel>
            <Carousel.Item>
                <img
                    className="d-block w-100 my-slide-photo"
                    // style={{ height: 500}}
                    src={picture1}
                    alt="First slide"
                />
                <Carousel.Caption>
                    {/* <h3>25 lat doświadczenia.</h3> */}
                    <p>Ekologiczne opakowania</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100 my-slide-photo"
                    // style={{ height: 500 }}
                    src={picture2}
                    alt="Second slide"
                />
                <Carousel.Caption>
                    {/* <h3>Bogaty wybór.</h3> */}
                    <p>Szeroki wybór asortymentu</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100 my-slide-photo"
                    // style={{ height: 500 }}
                    src={picture3}
                    alt="Third slide"
                />
                <Carousel.Caption>
                    {/* <h3>First slide label</h3> */}
                    <p>25 lat doświadczenia</p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}

export default Slides;