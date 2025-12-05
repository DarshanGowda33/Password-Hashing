import { Shield, Lock, CheckCircle, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Password Security Tool
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A secure, easy-to-use platform for hashing and verifying passwords using industry-standard SHA-256 encryption
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="flex justify-center mb-4">
              <Shield className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Secure Hashing</h3>
            <p className="text-gray-600 text-sm">
              Military-grade SHA-256 encryption to protect your passwords
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="flex justify-center mb-4">
              <Lock className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Verification</h3>
            <p className="text-gray-600 text-sm">
              Verify passwords against stored hashes instantly
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-12 h-12 text-cyan-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">One-Way Encryption</h3>
            <p className="text-gray-600 text-sm">
              Original passwords cannot be recovered from hashes
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="flex justify-center mb-4">
              <Zap className="w-12 h-12 text-amber-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Instant Results</h3>
            <p className="text-gray-600 text-sm">
              Get your hash or verification result in seconds
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Enter Password</h3>
              <p className="text-gray-600">
                Input your password in the secure text field
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Process</h3>
              <p className="text-gray-600">
                Our tool processes your password using SHA-256 algorithm
              </p>
            </div>

            <div className="text-center">
              <div className="bg-cyan-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-cyan-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Get Result</h3>
              <p className="text-gray-600">
                Copy your hash and use it securely in your applications
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Frequently Asked Questions</h2>

          <div className="space-y-4 max-w-3xl mx-auto">
            <details className="bg-white rounded-lg shadow-md p-6 cursor-pointer group">
              <summary className="flex items-center justify-between font-semibold text-gray-800 select-none">
                <span>What is SHA-256?</span>
                <span className="text-2xl text-gray-400 group-open:text-gray-600">+</span>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                SHA-256 (Secure Hash Algorithm 256-bit) is a cryptographic hash function that converts any input data into a unique 256-bit (32-byte) hexadecimal string. It's a one-way function, meaning you cannot reverse-engineer the original password from the hash. It's widely used for password storage, data integrity verification, and digital signatures.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 cursor-pointer group">
              <summary className="flex items-center justify-between font-semibold text-gray-800 select-none">
                <span>Is my password secure when I enter it here?</span>
                <span className="text-2xl text-gray-400 group-open:text-gray-600">+</span>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                Yes, your password is completely secure. All processing happens in your browser using the Web Crypto API. Your passwords are never sent to our servers or any external service. The hashing happens locally on your device, ensuring maximum privacy and security.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 cursor-pointer group">
              <summary className="flex items-center justify-between font-semibold text-gray-800 select-none">
                <span>Can hashes be reversed to get the original password?</span>
                <span className="text-2xl text-gray-400 group-open:text-gray-600">+</span>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                No, SHA-256 is a one-way cryptographic function. Once a password is hashed, it cannot be reversed mathematically to retrieve the original password. This is why hashes are ideal for secure password storage. An attacker with access to the hash still cannot determine the original password.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 cursor-pointer group">
              <summary className="flex items-center justify-between font-semibold text-gray-800 select-none">
                <span>How can I verify if a password matches a hash?</span>
                <span className="text-2xl text-gray-400 group-open:text-gray-600">+</span>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                To verify a password, hash it using the same SHA-256 algorithm and compare it with the stored hash. If both hashes match exactly, it means the password is correct. Our Verify Password tool does this automatically for you. Simply enter the password and paste the stored hash to check if they match.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 cursor-pointer group">
              <summary className="flex items-center justify-between font-semibold text-gray-800 select-none">
                <span>Is SHA-256 still considered secure in 2024?</span>
                <span className="text-2xl text-gray-400 group-open:text-gray-600">+</span>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                Yes, SHA-256 remains cryptographically secure for hashing purposes. However, for password storage in production applications, it's recommended to use password hashing functions like bcrypt, Argon2, or scrypt that include salt and multiple iterations to resist brute-force attacks. This tool is great for learning and testing, but use dedicated libraries for production systems.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 cursor-pointer group">
              <summary className="flex items-center justify-between font-semibold text-gray-800 select-none">
                <span>Do you store my passwords or hashes?</span>
                <span className="text-2xl text-gray-400 group-open:text-gray-600">+</span>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                No, we do not store any passwords, hashes, or personal data from your hashing operations. All processing is done locally in your browser. We only store your account credentials for authentication purposes. Your privacy is our highest priority, and no hashing data leaves your device.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 cursor-pointer group">
              <summary className="flex items-center justify-between font-semibold text-gray-800 select-none">
                <span>Can I use this tool for production applications?</span>
                <span className="text-2xl text-gray-400 group-open:text-gray-600">+</span>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                This tool is excellent for learning, testing, and development. However, for production applications, we recommend using dedicated password hashing libraries like bcrypt or Argon2 that include built-in salt and work factor protections. These provide better security against rainbow table and brute-force attacks compared to plain SHA-256.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
