import React from 'react';
import { menLevelTwo } from '../../../../data/category/level two/menLevelTwo';
import { menLevelThree } from '../../../../data/category/level three/menLevelThree';
import { womenLevelTwo } from '../../../../data/category/level two/womenLevelTwo';
import { womenLevelThree } from '../../../../data/category/level three/womenLevelThree';
import { furnitureLevelTwo } from '../../../../data/category/level two/furnitureLevleTwo';
import { furnitureLevelThree } from '../../../../data/category/level three/furnitureLevelThree';
import CategoryProductRow from './CategoryProductRow';

const CategorySection = () => {
    const sections = [
        {
            name: "Men",
            categoryId: "men",
            levelTwo: menLevelTwo,
            levelThree: menLevelThree,
            accent: 'bg-blue-600',
            text: 'text-blue-600'
        },
        {
            name: "Women",
            categoryId: "women",
            levelTwo: womenLevelTwo,
            levelThree: womenLevelThree,
            accent: 'bg-pink-600',
            text: 'text-pink-600'
        },
        {
            name: "Home & Furniture",
            categoryId: "home_furniture",
            levelTwo: furnitureLevelTwo,
            levelThree: furnitureLevelThree,
            accent: 'bg-orange-600',
            text: 'text-orange-600'
        },
    ];

    return (
        <section className="space-y-20">
            {sections.map((section) => (
                <div key={section.categoryId} className="space-y-12">
                    {/* Level 1 Heading */}
                    <div className="flex items-center gap-4">
                        <div className={`h-10 w-2 ${section.accent} rounded-full`}></div>
                        <h2 className="text-4xl lg:text-6xl font-black text-gray-900 tracking-tight uppercase">
                            {section.name} <span className="text-gray-300 font-light">COLLECTION</span>
                        </h2>
                    </div>

                    <div className="space-y-16">
                        {section.levelTwo.map((l2: any) => (
                            <div key={l2.categoryId} className="space-y-6">
                                {/* Level 2 Heading */}
                                <div className="flex items-center justify-between border-b-2 border-gray-100 pb-2">
                                    <h3 className={`text-2xl font-extrabold ${section.text} tracking-wide uppercase italic`}>
                                        {l2.name}
                                    </h3>
                                    <div className="h-px flex-grow mx-4 bg-gray-100 hidden md:block"></div>
                                    <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">SECTION</span>
                                </div>

                                {/* Level 3 Rows */}
                                <div className="grid grid-cols-1 gap-4">
                                    {section.levelThree
                                        .filter((l3: any) => l3.parentCategoryId === l2.categoryId)
                                        .slice(0, 10) // Small limit per Level 2 to prevent extreme page length, can adjust
                                        .map((l3: any) => (
                                            <div key={l3.categoryId} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-50">
                                                <CategoryProductRow
                                                    title={l3.name}
                                                    categoryId={l3.categoryId}
                                                />
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
};

export default CategorySection;
