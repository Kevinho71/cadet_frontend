import { useState } from 'react';
import { MessageCircle, HelpCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACTO } from '@/shared/constants/mockData';

export function FloatingButtons() {
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hola, necesito información sobre el CADET.');
    const whatsappNumber = CONTACTO.whatsapp.replace(/\+|\s/g, '');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <>
      {/* WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          onClick={handleWhatsAppClick}
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#128C7E] shadow-lg"
          size="icon"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </Button>
      </div>

      {/* Help Button */}
      <div className="fixed bottom-24 right-6 z-40">
        <Button
          onClick={() => setShowHelp(!showHelp)}
          className="w-14 h-14 rounded-full bg-blue-500 hover:bg-blue-600 shadow-lg"
          size="icon"
          aria-label="Ayuda"
        >
          {showHelp ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <HelpCircle className="w-6 h-6 text-white" />
          )}
        </Button>

        {/* Help Popup */}
        {showHelp && (
          <div className="absolute bottom-16 right-0 w-72 bg-white rounded-xl shadow-2xl p-4 animate-in slide-in-from-bottom-5 duration-200">
            <h3 className="font-bold text-gray-900 mb-2">¿Necesitas ayuda?</h3>
            <p className="text-sm text-gray-600 mb-3">
              Estamos aquí para asistirte. Puedes contactarnos por:
            </p>
            <div className="space-y-2">
              <Button
                onClick={handleWhatsAppClick}
                variant="outline"
                className="w-full justify-start"
              >
                <MessageCircle className="w-4 h-4 mr-2 text-[#25D366]" />
                WhatsApp
              </Button>
              <a href={`tel:${CONTACTO.telefono}`}>
                <Button variant="outline" className="w-full justify-start">
                  <span className="mr-2">📞</span>
                  Llamar ahora
                </Button>
              </a>
              <a href={`mailto:${CONTACTO.email}`}>
                <Button variant="outline" className="w-full justify-start">
                  <span className="mr-2">✉️</span>
                  Enviar email
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default FloatingButtons;
