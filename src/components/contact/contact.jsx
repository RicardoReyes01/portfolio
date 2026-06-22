import './contact.css';

export default function Contact() {
    return (
      <div className="contact" id="contact">
            <div className="contact-header">
                <h2>CONTACT</h2>
            </div>
        <div className="contact-form-card">
          <form>
            <div className="form-row">
              <div>
                <label>Name</label>
                <input type="text" placeholder="John Carter" />
              </div>
              <div>
                <label>Email</label>
                <input type="email" placeholder="contact@email.com" />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label>Phone</label>
                <input type="text" placeholder="(245) 245 - 1345" />
              </div>
              <div>
                <label>Subject</label>
                <select>
                  <option>Select</option>
                  <option>Project</option>
                  <option>Collaboration</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div>
              <label>Message</label>
              <textarea placeholder="Please write your message..." />
            </div>

            <button type="submit">Send message</button>
          </form>
        </div>
      </div>
    );
}