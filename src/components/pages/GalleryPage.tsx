import React, { useMemo, useState } from 'react';
import { Camera, X } from 'lucide-react';
import InfiniteMenu, { InfiniteMenuItem } from '../InfiniteMenu';
import { Photo, PageView } from '../../types';
import { useTheme } from '../../contexts/ThemeContext';

interface GalleryPageProps {
    photos: Photo[];
    onLoginClick: () => void;
    setCurrentPage: (page: PageView) => void;
}

const GalleryPage: React.FC<GalleryPageProps> = ({ photos }) => {
    const [galleryFilter] = useState<string>('all');
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
    const { isDark } = useTheme();

    const filteredPhotos = useMemo(() => {
        if (galleryFilter === 'all') return photos;
        return photos.filter(p => p.eventId === galleryFilter);
    }, [photos, galleryFilter]);

    const menuItems: InfiniteMenuItem[] = useMemo(
        () =>
            filteredPhotos.map(photo => ({
                image: photo.url,
                title: photo.caption || 'DAC Moment',
                description: 'Data Analytics Club Gallery',
            })),
        [filteredPhotos]
    );

    return (
        <div className={`relative w-full h-[calc(100dvh-8.75rem)] md:h-[calc(100dvh-6rem)] min-h-[440px] mt-[4.5rem] sm:mt-24 overflow-hidden ${isDark ? 'bg-transparent' : 'bg-[#f8fafc]'}`}>
            <InfiniteMenu
                items={menuItems}
                count={160}
                tileSize={0.63}
                roundness={0.2}
                zoom={1.65}
                pullBack={1}
                stretch={0.6}
                inertia={0.6}
                autoplay={3}
                grayscale={true}
                dim={0.5}
                intro={true}
                showInfo={true}
                theme={isDark ? 'dark' : 'light'}
                accentColor="#9333ea"
                onItemClick={(_item, index) => {
                    const photo = filteredPhotos[index];
                    if (photo) setSelectedPhoto(photo);
                }}
            />

            {/* Top subtle instruction badge (keeps center-bottom action button clear) */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-center pointer-events-none z-10 px-4">
                <div className={`backdrop-blur-xl border px-5 py-2 rounded-full flex items-center gap-3 shadow-xl ${isDark ? 'bg-black/45 border-white/10' : 'bg-white/80 border-black/10'}`}>
                    <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                    <span className={`text-xs font-medium ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                        Drag to explore
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1 border-l border-white/10 pl-3">
                        <Camera className="w-3 h-3" /> WebGL2
                    </span>
                </div>
            </div>

            {/* Lightbox Modal when clicking active tile/action */}
            {selectedPhoto && (
                <div
                    className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in-up"
                    onClick={() => setSelectedPhoto(null)}
                >
                    <button
                        type="button"
                        onClick={() => setSelectedPhoto(null)}
                        aria-label="Close photo preview"
                        className="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors z-10"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div
                        className="max-w-5xl max-h-[90vh] relative"
                        onClick={e => e.stopPropagation()}
                    >
                        <img
                            src={selectedPhoto.url}
                            alt={selectedPhoto.caption}
                            decoding="async"
                            className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
                        />
                        {selectedPhoto.caption && (
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                                <p className="text-white text-lg font-medium">{selectedPhoto.caption}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default GalleryPage;
