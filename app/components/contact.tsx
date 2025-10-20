'use client';

export default function Contact() {
    return (
        <section className="contact" id="contact">
            <h2 className="heading">Contact <span>Me</span></h2>
            <form action="">
                <div className="input-group">
                    <div className="input-box">
                        <input type="text" name="name" id="name" placeholder="Your Name" />
                        <input type="email" name="email" id="email" placeholder="Your Email" />
                    </div>
                    <div className="input-box">
                        <input type="number" name="number" id="number" placeholder="Your Number" />
                        <input type="text" name="subject" id="subject" placeholder="Your Subject" />
                    </div>
                </div>
                <div className="input-group-2">
                    <textarea name="message" id="message" placeholder="Your Message" cols={30} rows={10}></textarea>
                    <input type="submit" value="Send Message" className="btn" />
                </div>
            </form>
        </section>
    );
}