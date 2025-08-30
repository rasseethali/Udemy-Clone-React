import one from "../assets/image/saleimage.png"



// sale-image
function Saleimage() {
    return (
        <div className="sale-image">
            <img src={one} alt="sale Image" className="sale-image__image" />
            <div className="sale-image__offer">
                <h2>Udemy Flash Sale! 24 hours to save.</h2>
                <p>
                    Get the top Course for just 499.<br />
                    Just one day to save a lifetime to learn
                </p>
            </div>
        </div>

    )
}

export default Saleimage