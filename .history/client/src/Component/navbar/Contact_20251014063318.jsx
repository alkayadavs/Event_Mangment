import NavbarH from "./NavbarH";

export default function Contact() {
  return (
    <>
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
        <NavbarH />
        <div className="py-8 px-6 mx-auto max-w-screen-md bg-white shadow-lg rounded-lg mt-12">
          <h2 className="mb-4 text-4xl font-extrabold text-center text-purple-600
          ">
            Contact Us
          </h2>
          <p className="mb-4 font-light text-center text-gray-500 sm:text-lg">
            Any questions or feedback about our events? Reach out below!
          </p>
          <form>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="flex-1">
                <label className="block mb-1 text-sm font-medium text-gray-900">
                  First Name
                </label>
                <input
                  type="text"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg w-full p-2.5"
                  placeholder="First Name"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block mb-1 text-sm font-medium text-gray-900">
                  Last Name
                </label>
                <input
                  type="text"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg w-full p-2.5"
                  placeholder="Last Name"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block mb-1 text-sm font-medium text-gray-900">
                Email
              </label>
              <input
                type="email"
                className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg w-full p-2.5"
                id="email"
                placeholder="Enter Your Email"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block mb-1 text-sm font-medium text-gray-900">
                Message
              </label>
              <textarea
                rows="5"
                className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg w-full p-2.5"
                placeholder="Message..."
                required
              />
            </div>
            <button
              type="submit"
              className="float-right bg-blue-600 text-white rounded-lg px-6 py-2 font-bold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
