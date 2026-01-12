import { useState } from "react";

function Header() {
    const [language, setLanguage] = useState("USD");

    return (
        <header>
            <div className="header-container">
                <img className="tripadvisor-image" src="https://static.tacdn.com/img2/brand_refresh_2025/logos/wordmark.svg" alt="" />
                <div className="button_layout">
                    <button>Rewards</button>
                    <button>Discover</button>
                    <button>Review</button>
                    <button>Forums</button>
                </div>

                <div className='LanguageAndLoginBtn'>
                    <button className='languagebtn'>
                        <img src="\public\images\internet (1).png" alt="" />
                        <span className='divider'></span>
                        <span className='txt'>
                            USD
                        </span>
                    </button>
                </div>
                <div className="signin">
                    <button >Sign in</button>
                </div>
            </div>
        </header>
    )
}

export default Header