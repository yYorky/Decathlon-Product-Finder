import React from 'react';
import { ProductRecommendation } from '../types';
import { CheckCircleIcon } from './Icons';

interface RecommendationCardProps {
  recommendation: ProductRecommendation;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 ease-in-out flex flex-col border border-gray-100">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-[#3c52b8] flex-1 pr-4">{recommendation.productName}</h3>
          <span className="text-2xl font-extrabold text-[#3c52b8] whitespace-nowrap">
            S${recommendation.price.toFixed(2)}
          </span>
        </div>
        <p className="text-[#3c52b8]/80 text-sm mb-4">{recommendation.reason}</p>
        <div>
          <h4 className="font-semibold text-[#3c52b8] mb-2">Key Features:</h4>
          <ul className="space-y-2">
            {recommendation.features.map((feature, index) => (
              <li key={index} className="flex items-start text-sm">
                <CheckCircleIcon className="w-5 h-5 text-[#6edbab] mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-[#3c52b8]/80">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="bg-gray-50 p-4 mt-auto">
        <a 
          href={`https://www.decathlon.sg/search?query=${encodeURIComponent(recommendation.productName)}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="block w-full text-center bg-[#3c52b8] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#32459c] transition-colors duration-200"
        >
          View on Decathlon.sg
        </a>
      </div>
    </div>
  );
};

export default RecommendationCard;