'use client';

import React, { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import {
    scheduleData,
    piketSchedule,
    getWeekType,
    getWeekNumber,
    getDayKey,
    getDayName,
} from "../data/scheduleData"

const Schedule = () => {
    const today = new Date()
    const dayIndex = today.getDay()
    const dayKey = getDayKey(dayIndex)
    const dayName = getDayName(dayIndex)
    
    // Mendapatkan tipe minggu (teori/praktek)
    const weekType = getWeekType()
    const weekNumber = getWeekNumber()

    useEffect(() => {
        AOS.init()
        AOS.refresh()
    }, [])

    // Mendapatkan jadwal hari ini berdasarkan tipe minggu
    const todaySchedule = scheduleData[weekType]?.[dayKey] || []
    
    // Mendapatkan jadwal piket hari ini
    const currentPiketNames = piketSchedule[dayKey] || []

    return (
        <>
            {/* Jadwal Mapel */}
            <div className="lg:flex lg:justify-center lg:gap-32 lg:mb-10 lg:mt-16">
                <div className="text-white flex flex-col justify-center items-center mt-8 md:mt-3 overflow-y-hidden">
                    {/* Header dengan info minggu */}
                    <div 
                        className="text-sm font-medium mb-2 px-3 py-1 rounded-full bg-white/10"
                        data-aos="fade-up" 
                        data-aos-duration="400"
                    >
                        Minggu {weekType === "teori" ? "Teori" : "Praktek"}
                    </div>
                    
                    <div className="text-2xl font-medium mb-5" data-aos="fade-up" data-aos-duration="500">
                        {dayName}
                    </div>
                    
                    <div data-aos="fade-up" data-aos-duration="400">
                        {todaySchedule.length > 0 ? (
                            todaySchedule.map((item, index) => (
                                <div
                                    key={index}
                                    className={`flex justify-between py-[0.50rem] w-72 px-3 ${
                                        item.highlight 
                                            ? "border-t-2 border-white" 
                                            : "opacity-60"
                                    } ${
                                        index === todaySchedule.length - 1 ? "border-b-2 border-white" : ""
                                    }`}
                                    data-aos="fade-up"
                                    data-aos-duration={600 + index * 50}
                                >
                                    <div className="w-[50%] text-base font-medium">{item.subject}</div>
                                    <div className="flex justify-center items-center text-sm">{item.time}</div>
                                </div>
                            ))
                        ) : (
                            <p className="opacity-50">Tidak Ada Jadwal Hari Ini</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Jadwal Piket */}
            <div className="text-white flex flex-col justify-center items-center mt-8 lg:mt-0 lg:mb-[10rem] mb-10 overflow-y-hidden">
                <div
                    className="text-2xl font-medium mb-5 text-center"
                    data-aos="fade-up"
                    data-aos-duration="500"
                >
                    Piket
                </div>
                {currentPiketNames.length > 0 ? (
                    currentPiketNames.map((piketName, index) => (
                        <div
                            key={index}
                            className={`border-t-2 border-white flex justify-center py-[0.50rem] w-72 px-3 ${
                                index === currentPiketNames.length - 1 ? "border-b-2" : ""
                            }`}
                            data-aos="fade-up"
                            data-aos-duration={600 + index * 100}
                        >
                            <div className="text-base font-medium">{piketName}</div>
                        </div>
                    ))
                ) : (
                    <p className="opacity-50">Tidak Ada Jadwal Hari Ini</p>
                )}
            </div>
        </>
    )
}

export default Schedule
