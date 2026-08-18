import React, { useState, useEffect } from 'react';
import { HotelSettings, BBSlide, BBPageSettings, BBContentPage, KeyOffering, PlatformFeature, AboutPlatformSection, HowItWorksSection, HowItWorksStep, BBFooterSettings } from '../../types';

interface BBManagerProps {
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

const featureIconOptions = [
    'FinancialCapital',
    'DigitalServices',
    'ExpertGuidance',
    'CitizenSupport',
    'RuralUrban',
    'SocialWelfare'
];

const howItWorksIconOptions = [
    'Register',
    'Discover',
    'Apply',
    'Track'
];

const BBManager: React.FC<BBManagerProps> = ({ settings, setSettings }) => {
    const [bbSettings, setBbSettings] = useState<BBPageSettings>(settings.bbPageSettings);
    const [saveMessage, setSaveMessage] = useState('');
    
    useEffect(() => {
        setBbSettings(settings.bbPageSettings);
    }, [settings.bbPageSettings]);

    const showSaveMessage = (message: string) => {
        setSaveMessage(message);
        setTimeout(() => setSaveMessage(''), 3000);
    };

    const handleSave = () => {
        // Clean up main slides
        const finalSlides = bbSettings.slides
            .filter(s => s.imageUrl && s.title)
            .map(s => s.id.startsWith('new-') ? { ...s, id: `bbs-${Date.now()}-${Math.random()}` } : s);
        
        // Clean up content page slides
        const finalContentPages = bbSettings.contentPages.map(page => ({
            ...page,
            slides: page.slides
                .filter(s => s.imageUrl && s.title)
                .map(s => s.id.startsWith('new-') ? { ...s, id: `bbps-${Date.now()}-${Math.random()}` } : s)
        }));
            
        const updatedSettings = { ...settings, bbPageSettings: { ...bbSettings, slides: finalSlides, contentPages: finalContentPages } };
        setSettings(updatedSettings);
        showSaveMessage('BB Page settings saved successfully!');
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setBbSettings(prev => ({ ...prev!, [name]: value }));
    };
    
    // Main Slideshow Management
    const handleSlideChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const updatedSlides = [...bbSettings.slides];
        updatedSlides[index] = { ...updatedSlides[index], [name]: value };
        setBbSettings(prev => ({ ...prev!, slides: updatedSlides }));
    };

    const handleImageUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const base64 = await fileToBase64(e.target.files[0]);
            const updatedSlides = [...bbSettings.slides];
            updatedSlides[index] = { ...updatedSlides[index], imageUrl: base64 };
            setBbSettings(prev => ({ ...prev!, slides: updatedSlides }));
        }
    };
    
    const addSlide = () => {
        const newSlide: BBSlide = { id: `new-${Date.now()}`, imageUrl: '', title: '', subtitle: '' };
        setBbSettings(prev => ({ ...prev!, slides: [...prev!.slides, newSlide] }));
    };

    const removeSlide = (id: string) => {
        setBbSettings(prev => ({ ...prev!, slides: prev!.slides.filter(s => s.id !== id) }));
    };
    
    // Key Offerings Management
    const handleOfferingChange = (index: number, field: keyof KeyOffering, value: string) => {
      const updatedOfferings = [...(bbSettings.keyOfferings || [])];
      updatedOfferings[index] = { ...updatedOfferings[index], [field]: value };
      setBbSettings(prev => ({...prev!, keyOfferings: updatedOfferings}));
    };
  
    const handleOfferingImageUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
          const base64 = await fileToBase64(e.target.files[0]);
          handleOfferingChange(index, 'imageUrl', base64);
        }
    };

    // About Platform Section Management
    const handleAboutPlatformChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setBbSettings(prev => ({
            ...prev,
            aboutPlatformSection: {
                ...prev.aboutPlatformSection,
                [name]: value
            } as AboutPlatformSection
        }));
    };

    const handlePlatformFeatureChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const updatedFeatures = [...(bbSettings.aboutPlatformSection?.features || [])];
        updatedFeatures[index] = { ...updatedFeatures[index], [name]: value };
        setBbSettings(prev => ({
            ...prev,
            aboutPlatformSection: {
                ...prev.aboutPlatformSection,
                features: updatedFeatures
            } as AboutPlatformSection
        }));
    };
    
    // How It Works Section Management
    const handleHowItWorksChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBbSettings(prev => ({ ...prev, howItWorksSection: { ...prev.howItWorksSection, title: e.target.value } as HowItWorksSection }));
    };
    
    const handleHowItWorksStepChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const updatedSteps = [...(bbSettings.howItWorksSection?.steps || [])];
        updatedSteps[index] = { ...updatedSteps[index], [name]: value };
        setBbSettings(prev => ({ ...prev, howItWorksSection: { ...prev.howItWorksSection, steps: updatedSteps } as HowItWorksSection }));
    };

    // Footer Management
    const handleFooterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setBbSettings(prev => ({ ...prev, footerSettings: { ...prev.footerSettings, [name]: value } as BBFooterSettings }));
    };


    // Content Page Management
    const handleContentPageChange = (index: number, e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const updatedPages = [...bbSettings.contentPages];
        updatedPages[index] = { ...updatedPages[index], [name]: value };
        setBbSettings(prev => ({ ...prev!, contentPages: updatedPages }));
    };

    const handleContentPageSlideChange = (pageIndex: number, slideIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const updatedPages = [...bbSettings.contentPages];
        const updatedSlides = [...updatedPages[pageIndex].slides];
        updatedSlides[slideIndex] = { ...updatedSlides[slideIndex], [name]: value };
        updatedPages[pageIndex] = { ...updatedPages[pageIndex], slides: updatedSlides };
        setBbSettings(prev => ({ ...prev!, contentPages: updatedPages }));
    };
    
    const handleContentPageBannerUpload = async (pageIndex: number, slideIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
         if (e.target.files && e.target.files[0]) {
            const base64 = await fileToBase64(e.target.files[0]);
            const updatedPages = [...bbSettings.contentPages];
            const updatedSlides = [...updatedPages[pageIndex].slides];
            updatedSlides[slideIndex] = { ...updatedSlides[slideIndex], imageUrl: base64 };
            updatedPages[pageIndex] = { ...updatedPages[pageIndex], slides: updatedSlides };
            setBbSettings(prev => ({ ...prev!, contentPages: updatedPages }));
        }
    };

    const addContentPageSlide = (pageIndex: number) => {
        const updatedPages = [...bbSettings.contentPages];
        if (updatedPages[pageIndex].slides.length >= 10) {
            alert("You can add a maximum of 10 slides per page.");
            return;
        }
        const newSlide: BBSlide = { id: `new-page-slide-${Date.now()}`, imageUrl: '', title: '', subtitle: '' };
        updatedPages[pageIndex].slides.push(newSlide);
        setBbSettings(prev => ({ ...prev!, contentPages: updatedPages }));
    };

    const removeContentPageSlide = (pageIndex: number, slideId: string) => {
        const updatedPages = [...bbSettings.contentPages];
        updatedPages[pageIndex].slides = updatedPages[pageIndex].slides.filter(s => s.id !== slideId);
        setBbSettings(prev => ({ ...prev!, contentPages: updatedPages }));
    };


    if (!bbSettings) {
        return <div>Loading BB settings...</div>;
    }

    return (
        <div className="pb-24">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-brand-dark">Manage 'B.B' Page</h2>
                 <div className="flex items-center space-x-4">
                    {saveMessage && <p className="text-green-600 font-medium">{saveMessage}</p>}
                    <button onClick={handleSave} className="bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
                {/* General Settings */}
                <div className="p-4 border rounded-md">
                    <h3 className="text-xl font-semibold mb-4 text-brand-primary">General Info</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Company Name</label>
                            <input type="text" name="companyName" value={bbSettings.companyName} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Logo Image URL</label>
                            <input type="text" name="logoUrl" value={bbSettings.logoUrl} onChange={handleInputChange} placeholder="Paste URL or leave blank for default" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2" />
                        </div>
                    </div>
                </div>

                {/* 'How It Works' Section */}
                {bbSettings.howItWorksSection && (
                    <div className="p-4 border rounded-md">
                        <h3 className="text-xl font-semibold mb-4 text-brand-primary">Manage 'How It Works' Section</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Section Title</label>
                            <input type="text" name="title" value={bbSettings.howItWorksSection.title} onChange={handleHowItWorksChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"/>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            {bbSettings.howItWorksSection.steps.map((step, index) => (
                                <div key={step.id} className="p-3 bg-gray-50 rounded border space-y-2">
                                    <h4 className="font-bold">Step {index + 1}</h4>
                                    <input type="text" name="title" value={step.title} onChange={(e) => handleHowItWorksStepChange(index, e)} placeholder="Step Title" className="block w-full text-sm p-2 border-gray-300 rounded"/>
                                    <textarea name="description" value={step.description} onChange={(e) => handleHowItWorksStepChange(index, e)} placeholder="Step Description" rows={3} className="block w-full text-sm p-2 border-gray-300 rounded"/>
                                    <select name="icon" value={step.icon} onChange={(e) => handleHowItWorksStepChange(index, e)} className="block w-full text-sm p-2 bg-white border-gray-300 rounded">
                                        {howItWorksIconOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                 {/* B.B. Footer Settings */}
                {bbSettings.footerSettings && (
                     <div className="p-4 border rounded-md">
                        <h3 className="text-xl font-semibold mb-4 text-brand-primary">Manage 'B.B' Footer</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">About Text</label>
                                <textarea name="aboutText" value={bbSettings.footerSettings.aboutText} onChange={handleFooterChange} rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"/>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input type="text" name="address" value={bbSettings.footerSettings.address} onChange={handleFooterChange} placeholder="Address" className="w-full border-gray-300 rounded-md shadow-sm p-2"/>
                                <input type="text" name="phone" value={bbSettings.footerSettings.phone} onChange={handleFooterChange} placeholder="Phone" className="w-full border-gray-300 rounded-md shadow-sm p-2"/>
                                <input type="text" name="email" value={bbSettings.footerSettings.email} onChange={handleFooterChange} placeholder="Email" className="w-full border-gray-300 rounded-md shadow-sm p-2"/>
                            </div>
                        </div>
                    </div>
                )}


                {/* About Platform Section */}
                {bbSettings.aboutPlatformSection && (
                    <div className="p-4 border rounded-md">
                        <h3 className="text-xl font-semibold mb-4 text-brand-primary">Manage 'About Platform' Section</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Title</label>
                                <input type="text" name="title" value={bbSettings.aboutPlatformSection.title} onChange={handleAboutPlatformChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">First Paragraph</label>
                                <textarea name="paragraph1" value={bbSettings.aboutPlatformSection.paragraph1} onChange={handleAboutPlatformChange} rows={4} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Second Paragraph</label>
                                <textarea name="paragraph2" value={bbSettings.aboutPlatformSection.paragraph2} onChange={handleAboutPlatformChange} rows={4} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"/>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Button Text</label>
                                    <input type="text" name="buttonText" value={bbSettings.aboutPlatformSection.buttonText} onChange={handleAboutPlatformChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"/>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Button Link</label>
                                    <input type="text" name="buttonLink" value={bbSettings.aboutPlatformSection.buttonLink} onChange={handleAboutPlatformChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"/>
                                </div>
                            </div>
                            
                            <h4 className="text-lg font-semibold text-brand-dark pt-4 border-t">Feature Cards</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {bbSettings.aboutPlatformSection.features.map((feature, index) => (
                                    <div key={feature.id} className="p-3 bg-gray-50 rounded border">
                                        <label className="block text-xs font-medium text-gray-600">Card {index + 1} Title</label>
                                        <input type="text" name="title" value={feature.title} onChange={(e) => handlePlatformFeatureChange(index, e)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                                        <label className="block text-xs font-medium text-gray-600 mt-2">Card {index + 1} Icon</label>
                                        <select name="icon" value={feature.icon} onChange={(e) => handlePlatformFeatureChange(index, e)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 text-sm bg-white">
                                            {featureIconOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                        </select>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}


                {/* Key Offerings */}
                <div className="p-4 border rounded-md">
                    <h3 className="text-xl font-semibold mb-4 text-brand-primary">Manage Key Offerings</h3>
                    <div className="space-y-4">
                        {(bbSettings.keyOfferings || []).map((offering, index) => (
                            <div key={offering.id} className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start p-4 bg-gray-50 rounded-md border">
                                <div className="flex flex-col items-center">
                                    {offering.imageUrl && <img src={offering.imageUrl} alt={`${offering.title} preview`} className="h-24 w-auto object-cover rounded-md mb-2"/>}
                                    <input type="file" id={`offering-img-${index}`} className="hidden" onChange={(e) => handleOfferingImageUpload(index, e)} />
                                    <label htmlFor={`offering-img-${index}`} className="cursor-pointer text-sm w-full text-center p-2 bg-gray-200 rounded-md hover:bg-gray-300">
                                        Upload Image
                                    </label>
                                    <input 
                                        type="text" 
                                        value={offering.imageUrl} 
                                        onChange={(e) => handleOfferingChange(index, 'imageUrl', e.target.value)} 
                                        placeholder="Or paste image URL" 
                                        className="mt-2 block w-full text-xs border-gray-300 rounded-md shadow-sm p-2"
                                    />
                                </div>
                                <div className="lg:col-span-2 space-y-2">
                                    <input type="text" value={offering.title} onChange={(e) => handleOfferingChange(index, 'title', e.target.value)} placeholder="Title" className="block w-full border-gray-300 rounded-md shadow-sm p-2" />
                                    <textarea value={offering.description} onChange={(e) => handleOfferingChange(index, 'description', e.target.value)} placeholder="Description" rows={3} className="block w-full border-gray-300 rounded-md shadow-sm p-2" />
                                    <input type="text" value={offering.linkText} onChange={(e) => handleOfferingChange(index, 'linkText', e.target.value)} placeholder="Link Text" className="block w-full border-gray-300 rounded-md shadow-sm p-2" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Slides Manager */}
                <div className="p-4 border rounded-md">
                    <h3 className="text-xl font-semibold mb-4 text-brand-primary">Homepage Slideshow</h3>
                    <div className="space-y-4">
                        {bbSettings.slides.map((slide, index) => (
                            <div key={slide.id} className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start p-4 bg-gray-50 rounded-md border">
                                <div className="flex flex-col items-center">
                                    {slide.imageUrl && <img src={slide.imageUrl} alt="Slide preview" className="h-24 w-auto object-cover rounded-md mb-2" />}
                                    <input type="file" id={`slide-img-${index}`} className="hidden" onChange={(e) => handleImageUpload(index, e)} />
                                    <label htmlFor={`slide-img-${index}`} className="cursor-pointer text-sm w-full text-center p-2 bg-gray-200 rounded-md hover:bg-gray-300">
                                        Upload Image
                                    </label>
                                     <input type="text" name="imageUrl" value={slide.imageUrl} onChange={(e) => handleSlideChange(index, e)} placeholder="Or paste image URL" className="mt-2 block w-full text-xs border-gray-300 rounded-md shadow-sm p-2" />
                                </div>
                                <div className="lg:col-span-2 space-y-2">
                                     <input type="text" name="title" value={slide.title} onChange={(e) => handleSlideChange(index, e)} placeholder="Title Text" className="block w-full border-gray-300 rounded-md shadow-sm p-2" />
                                     <input type="text" name="subtitle" value={slide.subtitle} onChange={(e) => handleSlideChange(index, e)} placeholder="Subtitle Text" className="block w-full border-gray-300 rounded-md shadow-sm p-2" />
                                     <button type="button" onClick={() => removeSlide(slide.id)} className="mt-2 text-sm text-red-600 hover:text-red-800">
                                        Remove Slide
                                     </button>
                                </div>
                            </div>
                        ))}
                    </div>
                     <button type="button" onClick={addSlide} className="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">
                        Add New Slide
                    </button>
                </div>

                {/* Content Pages Manager */}
                <div className="p-4 border rounded-md">
                    <h3 className="text-xl font-semibold mb-4 text-brand-primary">Content Pages</h3>
                     <div className="space-y-6">
                        {bbSettings.contentPages.map((page, pageIndex) => (
                            <div key={page.id} className="p-4 bg-gray-50 rounded-md border">
                                <h4 className="text-lg font-bold text-brand-dark mb-3">
                                    Manage Content for "{page.title}" Page
                                </h4>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Main Content (Below Banner)</label>
                                    <textarea name="content" value={page.content} onChange={(e) => handleContentPageChange(pageIndex, e)} placeholder="Page content (HTML allowed)" rows={5} className="block w-full border-gray-300 rounded-md shadow-sm p-2"></textarea>
                                </div>
                                <h5 className="text-md font-semibold text-brand-primary mt-4 mb-2">
                                    Banner Slideshow ({page.slides.length} / 10 slides)
                                </h5>
                                {page.slides.length === 0 && (
                                    <div className="text-center py-4 px-2 border-2 border-dashed border-gray-300 rounded-md">
                                        <p className="text-sm text-gray-500">No slides yet for this banner.</p>
                                        <p className="text-xs text-gray-400">Click the "Add Banner Slide" button below to create the slideshow.</p>
                                    </div>
                                )}
                                <div className="space-y-3 mt-3">
                                    {page.slides.map((slide, slideIndex) => (
                                         <div key={slide.id} className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start p-3 bg-white rounded-md border">
                                            <div className="flex flex-col items-center">
                                                {slide.imageUrl && <img src={slide.imageUrl} alt="Slide preview" className="h-20 w-auto object-cover rounded-md mb-2" />}
                                                <input type="file" id={`page-${pageIndex}-slide-${slideIndex}-img`} className="hidden" onChange={(e) => handleContentPageBannerUpload(pageIndex, slideIndex, e)} />
                                                <label htmlFor={`page-${pageIndex}-slide-${slideIndex}-img`} className="cursor-pointer text-xs w-full text-center p-2 bg-gray-200 rounded-md hover:bg-gray-300">
                                                    Upload Banner
                                                </label>
                                                <input type="text" name="imageUrl" value={slide.imageUrl} onChange={(e) => handleContentPageSlideChange(pageIndex, slideIndex, e)} placeholder="Or paste image URL" className="mt-1 block w-full text-xs border-gray-300 rounded-md shadow-sm p-1" />
                                            </div>
                                            <div className="lg:col-span-2 space-y-2">
                                                <input type="text" name="title" value={slide.title} onChange={(e) => handleContentPageSlideChange(pageIndex, slideIndex, e)} placeholder="Banner Title" className="block w-full border-gray-300 rounded-md shadow-sm p-2" />
                                                <input type="text" name="subtitle" value={slide.subtitle} onChange={(e) => handleContentPageSlideChange(pageIndex, slideIndex, e)} placeholder="Banner Subtitle" className="block w-full border-gray-300 rounded-md shadow-sm p-2" />
                                                <button type="button" onClick={() => removeContentPageSlide(pageIndex, slide.id)} className="mt-2 text-xs text-red-600 hover:text-red-800">
                                                    Remove Slide
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button 
                                    type="button" 
                                    onClick={() => addContentPageSlide(pageIndex)} 
                                    disabled={page.slides.length >= 10}
                                    className="mt-3 bg-blue-500 text-white text-sm py-1 px-3 rounded-md hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                >
                                    Add Banner Slide
                                </button>
                            </div>
                        ))}
                     </div>
                </div>
            </div>

            {/* Sticky Footer Save Button */}
            <div className="fixed bottom-0 left-64 right-0 bg-white/80 backdrop-blur-sm p-4 border-t border-gray-200 shadow-lg flex justify-end items-center z-20">
                <div className="flex items-center space-x-4">
                    {saveMessage && <p className="text-green-600 font-medium transition-opacity duration-300">{saveMessage}</p>}
                    <button onClick={handleSave} className="bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BBManager;