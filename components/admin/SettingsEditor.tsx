import React, { useState, useEffect } from 'react';
import { HotelSettings } from '../../types';

interface SettingsEditorProps {
  settings: HotelSettings;
  setSettings: (settings: HotelSettings) => void;
}

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const SettingsEditor: React.FC<SettingsEditorProps> = ({ settings, setSettings }) => {
  const [formData, setFormData] = useState<HotelSettings>(settings);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const base64 = await fileToBase64(e.target.files[0]);
        const updatedSettings = { ...formData, hotelLogo: base64 };
        setSettings(updatedSettings); // Autosave
        setFormData(updatedSettings);
        showSaveMessage('Logo updated successfully!');
    }
  };
  
  const handleOfferChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, currentOffer: { ...prev.currentOffer, [name]: value } }));
  };
  
  const handleStaffChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const updatedStaff = formData.staff.map((member, i) => i === index ? { ...member, [name]: value } : member);
    setFormData(prev => ({ ...prev, staff: updatedStaff }));
  };

  const handleStaffImageUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
     if (e.target.files && e.target.files[0]) {
        const base64 = await fileToBase64(e.target.files[0]);
        const updatedStaff = formData.staff.map((member, i) => i === index ? { ...member, imageUrl: base64 } : member);
        setFormData(prev => ({...prev, staff: updatedStaff}));
    }
  };

  const addStaffMember = () => {
    setFormData(prev => ({ ...prev, staff: [...prev.staff, { id: `new-${Date.now()}`, name: '', role: '', imageUrl: '' }] }));
  };

  const removeStaffMember = (idToRemove: string) => {
    setFormData(prev => ({ ...prev, staff: prev.staff.filter(member => member.id !== idToRemove) }));
  };
  
  const handleForeignGuestChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const updatedGuests = formData.foreignGuests.map((guest, i) => i === index ? { ...guest, [name]: value } : guest);
    setFormData(prev => ({ ...prev, foreignGuests: updatedGuests }));
  };

  const addForeignGuest = () => {
    setFormData(prev => ({ ...prev, foreignGuests: [...(prev.foreignGuests || []), { id: `new-${Date.now()}`, name: '', country: '' }] }));
  };

  const removeForeignGuest = (idToRemove: string) => {
    setFormData(prev => ({ ...prev, foreignGuests: prev.foreignGuests.filter(guest => guest.id !== idToRemove) }));
  };

  const showSaveMessage = (message: string) => {
    setSaveMessage(message);
    setTimeout(() => setSaveMessage(''), 3000);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedStaff = formData.staff
      .filter(s => s.name.trim() || s.role.trim() || s.imageUrl.trim())
      .map(s => s.id.startsWith('new-') ? {...s, id: `staff-${Date.now()}-${Math.random()}` } : s);
      
    const cleanedGuests = (formData.foreignGuests || [])
        .filter(g => g.name.trim() && g.country.trim())
        .map(g => g.id.startsWith('new-') ? {...g, id: `guest-${Date.now()}-${Math.random()}` } : g);
    
    const finalSettings = {...formData, staff: cleanedStaff, foreignGuests: cleanedGuests};
    setSettings(finalSettings);
    showSaveMessage('Text fields saved successfully!');
  };

  const ImageUploader: React.FC<{
      label: string; 
      images: string[]; 
      onAdd: (images: string[]) => void;
      onRemove: (index: number) => void;
    }> = ({ label, images, onAdd, onRemove }) => {
        
        const [urlInput, setUrlInput] = useState('');

        const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files) {
                const filesArray = Array.from(e.target.files);
                const base64Promises = filesArray.map(fileToBase64);
                const newImages = await Promise.all(base64Promises);
                onAdd([...images, ...newImages]);
            }
        };
        
        const handleAddUrls = () => {
            if (!urlInput.trim()) return;
            // Split by space, comma, or newline to support multiple URLs
            const urls = urlInput.split(/[\s,]+/).filter(url => {
                try {
                    new URL(url);
                    return true;
                } catch (e) {
                    return false;
                }
            });
            if (urls.length > 0) {
                onAdd([...images, ...urls]);
            }
            setUrlInput(''); // Clear input after adding
        };

        return (
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                     <div className="flex flex-col sm:flex-row gap-2 mb-4">
                        <input 
                            type="text"
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                            placeholder="Paste image URLs (comma or space separated)"
                            className="flex-grow p-2 border border-gray-300 rounded-md shadow-sm"
                        />
                        <button type="button" onClick={handleAddUrls} className="bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors duration-300 flex-shrink-0">
                            Add URL(s)
                        </button>
                    </div>

                    <div className="relative my-4">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="w-full border-t border-gray-300" />
                        </div>
                        <div className="relative flex justify-center">
                            <span className="bg-white px-2 text-sm text-gray-500">OR</span>
                        </div>
                    </div>
                    
                    <input type="file" multiple onChange={handleFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-secondary file:text-brand-primary hover:file:bg-brand-accent"/>
                    <div className="flex flex-wrap gap-4 mt-4">
                        {images.map((img, index) => (
                            <div key={index} className="relative">
                                <img src={img} alt={`Uploaded content ${index + 1}`} className="h-24 w-24 object-cover rounded-md shadow-sm"/>
                                <button onClick={() => onRemove(index)} className="absolute top-[-5px] right-[-5px] bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold leading-none transform hover:scale-110 transition-transform">&times;</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )
    };

  return (
    <div>
      <h2 className="text-3xl font-bold text-brand-dark mb-6">Site Settings</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-6">

        {/* General Settings */}
        <div className="p-4 border rounded-md">
            <h3 className="text-xl font-semibold mb-4 text-brand-primary">General</h3>
            {/* Logo Uploader */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hotel Logo</label>
                <div className="flex items-center gap-4">
                    {formData.hotelLogo && <img src={formData.hotelLogo} alt="Hotel Logo" className="h-16 w-auto border p-1 rounded-md"/>}
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-secondary file:text-brand-primary hover:file:bg-brand-accent"/>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <input type="text" name="hotelName" value={formData.hotelName} onChange={handleChange} placeholder="Hotel Name" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="landmark" value={formData.landmark} onChange={handleChange} placeholder="Landmark" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="contactPhone" value={formData.contactPhone} onChange={handleChange} placeholder="Contact Phone" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="contactEmail" value={formData.contactEmail} onChange={handleChange} placeholder="Contact Email" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="whatsAppNumber" value={formData.whatsAppNumber} onChange={handleChange} placeholder="WhatsApp Number" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="discordInviteLink" value={formData.discordInviteLink || ''} onChange={handleChange} placeholder="Discord Invite Link" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="googleMapsLink" value={formData.googleMapsLink} onChange={handleChange} placeholder="Google Maps Embed Link" className="md:col-span-2 w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="businessCertificateUrl" value={formData.businessCertificateUrl || ''} onChange={handleChange} placeholder="Business Certificate URL" className="md:col-span-2 w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="checkInTime" value={formData.checkInTime} onChange={handleChange} placeholder="Check-in Time (e.g., 2:00 PM)" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                <input type="text" name="checkOutTime" value={formData.checkOutTime} onChange={handleChange} placeholder="Check-out Time (e.g., 12:00 PM)" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
            </div>
        </div>

        {/* Images */}
        <div className="p-4 border rounded-md space-y-4">
            <h3 className="text-xl font-semibold mb-2 text-brand-primary">Site Images (Autosaved)</h3>
            <ImageUploader 
                label="Promotional Banners (Slideshow)"
                images={formData.promoBanners}
                onAdd={(newBanners) => { setSettings({...formData, promoBanners: newBanners}); showSaveMessage('Banners updated!'); }}
                onRemove={(index) => { setSettings({...formData, promoBanners: formData.promoBanners.filter((_, i) => i !== index)}); showSaveMessage('Banner removed!'); }}
            />
             <ImageUploader 
                label="Hotel Gallery"
                images={formData.galleryImages}
                onAdd={(newImages) => { setSettings({...formData, galleryImages: newImages}); showSaveMessage('Gallery updated!'); }}
                onRemove={(index) => { setSettings({...formData, galleryImages: formData.galleryImages.filter((_, i) => i !== index)}); showSaveMessage('Image removed!'); }}
            />
        </div>

        {/* Current Offer */}
        <div className="p-4 border rounded-md">
            <h3 className="text-xl font-semibold mb-4 text-brand-primary">Current Offer</h3>
            <div className="space-y-4">
                 <input type="text" name="title" value={formData.currentOffer.title} onChange={handleOfferChange} placeholder="Offer Title" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                 <input type="text" name="roomType" value={formData.currentOffer.roomType} onChange={handleOfferChange} placeholder="Target Room Type (e.g., Family)" className="w-full border-gray-300 rounded-md shadow-sm p-2" />
                 <textarea name="description" value={formData.currentOffer.description} onChange={handleOfferChange} rows={3} placeholder="Offer Description" className="w-full border-gray-300 rounded-md shadow-sm p-2"></textarea>
            </div>
        </div>
        
        {/* Staff */}
        <div className="p-4 border rounded-md">
            <h3 className="text-xl font-semibold mb-4 text-brand-primary">Manage Staff</h3>
            <div className="space-y-4">
                {formData.staff.map((member, index) => (
                    <div key={member.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center p-3 bg-gray-50 rounded-md">
                        <input type="text" name="name" value={member.name} onChange={(e) => handleStaffChange(index, e)} placeholder="Staff Name" className="w-full border-gray-300 rounded-md shadow-sm p-2"/>
                        <input type="text" name="role" value={member.role} onChange={(e) => handleStaffChange(index, e)} placeholder="Staff Role" className="w-full border-gray-300 rounded-md shadow-sm p-2"/>
                        <div className="md:col-span-2 flex items-center gap-2">
                           <input type="text" name="imageUrl" value={member.imageUrl} onChange={(e) => handleStaffChange(index, e)} placeholder="Image URL or upload" className="w-full border-gray-300 rounded-md shadow-sm p-2"/>
                           <input type="file" id={`staff-img-${index}`} className="hidden" onChange={(e) => handleStaffImageUpload(index, e)}/>
                           <label htmlFor={`staff-img-${index}`} className="cursor-pointer p-2 bg-gray-200 rounded-md hover:bg-gray-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                           </label>
                           <button type="button" onClick={() => removeStaffMember(member.id)} className="bg-red-500 text-white rounded-md hover:bg-red-600 p-2 h-10">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                           </button>
                        </div>
                    </div>
                ))}
            </div>
            <button type="button" onClick={addStaffMember} className="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">
                Add Staff Member
            </button>
        </div>
        
        {/* Foreign Guests */}
        <div className="p-4 border rounded-md">
            <h3 className="text-xl font-semibold mb-4 text-brand-primary">Manage Foreign Guests Banner</h3>
            <div className="space-y-3">
                {(formData.foreignGuests || []).map((guest, index) => (
                    <div key={guest.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center p-3 bg-gray-50 rounded-md">
                        <input type="text" name="name" value={guest.name} onChange={(e) => handleForeignGuestChange(index, e)} placeholder="Guest Name" className="w-full border-gray-300 rounded-md shadow-sm p-2"/>
                        <input type="text" name="country" value={guest.country} onChange={(e) => handleForeignGuestChange(index, e)} placeholder="Country" className="w-full border-gray-300 rounded-md shadow-sm p-2"/>
                        <button type="button" onClick={() => removeForeignGuest(guest.id)} className="bg-red-500 text-white rounded-md hover:bg-red-600 p-2 h-10 w-10 flex items-center justify-center justify-self-end">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                    </div>
                ))}
            </div>
            <button type="button" onClick={addForeignGuest} className="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">
                Add Guest
            </button>
        </div>


        <div className="flex items-center justify-end space-x-4">
            {saveMessage && <p className="text-green-600 font-medium">{saveMessage}</p>}
            <button type="submit" className="bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors">
                Save Text Fields
            </button>
        </div>
      </form>
    </div>
  );
};

export default SettingsEditor;