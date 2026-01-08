
import React, { useState } from 'react';
import { FormData } from '../types';

interface BookingFormProps {
  onSuccess: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<FormData>({
    consultation: '',
    name: '',
    email: ''
  });
  const [isEmailValid, setIsEmailValid] = useState(true);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'email') {
      setIsEmailValid(validateEmail(value));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateEmail(formData.email) && formData.name) {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="relative">
        <label className="block text-[9px] text-[#2ac2eb] tracking-[0.4em] font-bold mb-2 uppercase opacity-60">TRATAMIENTO</label>
        <textarea
          name="consultation"
          placeholder="¿En qué podemos ayudarle?"
          value={formData.consultation}
          onChange={handleChange}
          className="w-full bg-transparent border-b border-[#2ac2eb]/20 focus:border-[#2ac2eb] py-3 outline-none text-lg font-light placeholder:text-[#2ac2eb]/20 transition-colors resize-none h-24"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative">
          <label className="block text-[9px] text-[#2ac2eb] tracking-[0.4em] font-bold mb-2 uppercase opacity-60">SU NOMBRE</label>
          <input
            type="text"
            name="name"
            placeholder="Nombre completo"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-[#2ac2eb]/20 focus:border-[#2ac2eb] py-3 outline-none text-lg font-light placeholder:text-[#2ac2eb]/20 transition-colors"
            required
          />
        </div>
        <div className="relative">
          <label className="block text-[9px] text-[#2ac2eb] tracking-[0.4em] font-bold mb-2 uppercase opacity-60">CORREO</label>
          <input
            type="email"
            name="email"
            placeholder="contacto@email.com"
            value={formData.email}
            onChange={handleChange}
            className={`w-full bg-transparent border-b ${isEmailValid ? 'border-[#2ac2eb]/20' : 'border-red-300'} focus:border-[#2ac2eb] py-3 outline-none text-lg font-light placeholder:text-[#2ac2eb]/20 transition-colors`}
            required
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full btn-premium font-bold tracking-[0.4em] py-6 px-10 text-[10px] uppercase mt-4 group flex items-center justify-center space-x-4"
      >
        <span>AGENDAR CITA GRATUITA</span>
        <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
      </button>
    </form>
  );
};

export default BookingForm;
