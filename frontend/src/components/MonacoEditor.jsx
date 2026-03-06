import React from 'react';
import Editor from '@monaco-editor/react';
import { motion } from 'framer-motion';

const MonacoEditor = ({ code, onChange, theme = 'vs-dark' }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full h-[600px] border border-gray-700 rounded-lg overflow-hidden shadow-2xl"
        >
            <Editor
                height="100%"
                defaultLanguage="javascript"
                theme={theme}
                value={code}
                onChange={onChange}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                }}
            />
        </motion.div>
    );
};

export default MonacoEditor;
