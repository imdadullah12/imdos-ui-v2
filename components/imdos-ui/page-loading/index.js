import { motion } from "framer-motion";
import React from "react";

const PageLoading = () => {
    return (
        <div className="fixed top-[80px] right-0 w-full lg:w-[calc(100vw-300px)] h-full">
            <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden relative">
                <motion.div
                    className="h-full bg-[#29d] absolute left-0"
                    initial={{ width: "0%", x: 0 }}
                    animate={{ width: "100%", x: "100%" }}
                    transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "linear",
                    }}
                ></motion.div>
            </div>
        </div>
    );
};

export default PageLoading;