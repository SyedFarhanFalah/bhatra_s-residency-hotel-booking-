import React, { useState } from 'react';

interface QRCodeModalProps {
  bookingNumber: string;
  qrCodeImage: string;
  bookingDetailsText: string;
  onClose: () => void;
  guestEmail?: string;
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ bookingNumber, qrCodeImage, bookingDetailsText, onClose, guestEmail }) => {
  const [copyButtonText, setCopyButtonText] = useState('Copy Details');

  const handleCopy = () => {
    navigator.clipboard.writeText(bookingDetailsText).then(() => {
      setCopyButtonText('Copied!');
      setTimeout(() => setCopyButtonText('Copy Details'), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      setCopyButtonText('Failed to copy');
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 max-w-sm w-full text-center relative animate-fade-in-up">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-lg md:text-xl font-bold font-serif text-brand-primary mb-2">Confirm Booking via Discord</h2>
        <p className="text-gray-600 mb-6">Your booking is almost complete. Please follow the steps below to confirm via Discord.</p>
        
        <div className="my-4">
            <p className="text-sm text-gray-500">Your Booking Number:</p>
            <p className="text-xl font-mono font-bold text-brand-dark bg-brand-secondary p-2 rounded-md inline-block">{bookingNumber}</p>
        </div>

        <div className="text-left space-y-4">
            {/* Step 1 */}
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div className="flex-grow">
                    <h3 className="font-bold text-brand-dark">Join our Discord Server</h3>
                    <p className="text-sm text-gray-600">Scan the QR code with your phone to join our exclusive booking server.</p>
                    <div className="mt-2 flex justify-center">
                         <img src={qrCodeImage} alt="Discord Invite QR Code" className="w-40 h-40 border-4 border-brand-accent rounded-lg"/>
                    </div>
                </div>
            </div>
            
            {/* Step 2 */}
            <div className="flex items-start gap-4">
                 <div className="flex-shrink-0 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold">2</div>
                 <div className="flex-grow">
                    <h3 className="font-bold text-brand-dark">Copy Your Booking Details</h3>
                    <p className="text-sm text-gray-600">Click the button below to copy your complete booking information.</p>
                    <pre className="text-xs text-left bg-gray-100 p-3 rounded-md mt-2 max-h-32 overflow-y-auto font-sans">{bookingDetailsText}</pre>
                    <button onClick={handleCopy} className="mt-2 w-full bg-brand-accent text-brand-dark font-bold py-2 px-4 rounded-lg hover:bg-yellow-400 transition-colors duration-300">
                        {copyButtonText}
                    </button>
                 </div>
            </div>
            
             {/* Step 3 */}
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div className="flex-grow">
                    <h3 className="font-bold text-brand-dark">Send it to Us</h3>
                    <p className="text-sm text-gray-600">Paste the copied message into the chat and send it to our booking agent to finalize your reservation.</p>
                </div>
            </div>
        </div>

        {guestEmail && (
            <div className="text-center mt-6 p-3 bg-green-100 text-green-800 rounded-md text-sm">
                We've opened your email client with a confirmation for <strong>{guestEmail}</strong>. Please review and send it.
            </div>
        )}
      </div>
       <style>{`
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default QRCodeModal;