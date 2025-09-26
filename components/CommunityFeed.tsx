
import React from 'react';
import { Language, FeedItem, FeedItemType } from '../types';
import { UI_STRINGS, COMMUNITY_FEED_DATA } from '../constants';

interface CommunityFeedProps {
  lang: Language;
}

const FeedCard: React.FC<{ item: FeedItem; lang: Language }> = ({ item, lang }) => {
  const isOfficial = item.type === FeedItemType.Official;
  
  const cardStyles = {
    bg: isOfficial ? 'bg-blue-50 dark:bg-blue-900/30' : 'bg-white dark:bg-slate-700',
    border: isOfficial ? 'border-blue-500' : 'border-gray-300 dark:border-slate-600',
  };

  const badgeStyles = {
    bg: isOfficial ? 'bg-blue-500' : 'bg-gray-500',
    text: 'text-white',
  };

  return (
    <div className={`p-4 rounded-lg border-l-4 ${cardStyles.border} ${cardStyles.bg} shadow-sm`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <item.icon className={`w-8 h-8 p-1.5 rounded-full ${isOfficial ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start gap-2">
            <p className="font-semibold text-gray-800 dark:text-gray-200">{item.author[lang]}</p>
            <div className="flex flex-col items-end flex-shrink-0">
                <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${badgeStyles.bg} ${badgeStyles.text}`}>
                  {isOfficial ? UI_STRINGS.official[lang] : UI_STRINGS.userReport[lang]}
                </span>
                {item.verified === false && (
                    <span className="mt-1 text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                        {UI_STRINGS.pendingVerification[lang]}
                    </span>
                )}
            </div>
          </div>
          <p className="mt-1 text-gray-700 dark:text-gray-300">{item.content[lang]}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{item.timestamp}</p>
        </div>
      </div>
    </div>
  );
};

const CommunityFeed: React.FC<CommunityFeedProps> = ({ lang }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">{UI_STRINGS.community[lang]}</h2>
      <div className="space-y-4">
        {COMMUNITY_FEED_DATA.map(item => (
          <FeedCard key={item.id} item={item} lang={lang} />
        ))}
      </div>
    </div>
  );
};

export default CommunityFeed;
