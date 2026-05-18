import React, { useState, useEffect } from 'react';

function MessageList({ messages }) {
    // 카드 색상 및 그에 따른 텍스트 컬러 지정
    const colors = ['#FFFFFF', '#DBFF00', '#2B2B2B'];
    const imagesByColor = {
        '#FFFFFF': ['/degreeshow/2024/img/character/octopus-2-3.svg'],
        '#DBFF00': ['/degreeshow/2024/img/character/rock-2-1.svg'],
        '#2B2B2B': ['/degreeshow/2024/img/character/rabbit-2-1.svg'],
    };
    const textColorsByColor = {
        '#FFFFFF': { 
            toName: '#000000',
            text: '#000000',
            fromName: '#808080'
        },
        '#DBFF00': {
            toName: '#000000',
            text: '#000000',
            fromName: '#6E8000'
        },
        '#2B2B2B': {
            toName: '#DBFF00',
            text: '#FFFFFF',
            fromName: '#6B6B6B'
        },
    };

    // 색상 랜덤 배열
    const [shuffledColors, setShuffledColors] = useState([]);
    useEffect(() => {
        const shuffled = [...colors].sort(() => Math.random() - 0.5);
        setShuffledColors(shuffled);
    }, [messages]);

    // 메시지 카드들을 4개의 열로 정렬
    const columns = Array.from({ length: 4 }, () => []);
    messages.forEach((msg, index) => {
        columns[index % 4].push({ msg, msgIndex: index });
    });

    return (
        <div className="message-list-container">
            {columns.map((column, columnIndex) => (
                <div
                    key={columnIndex}
                    className="message-column"
                >
                    {column.map(({ msg, msgIndex }) => {
                        const color = shuffledColors[msgIndex % shuffledColors.length];
                        const image = imagesByColor[color][msgIndex % imagesByColor[color].length];
                        const { toName, text, fromName } = textColorsByColor[color] || {};

                        return (
                            <div
                                key={msg.id}
                                className="message-card-gb"
                                style={{ backgroundColor: color }}
                            >
                                <div className="img">
                                    <img className="character" src={image} alt="Character" />
                                </div>
                                <p className="toName" style={{ color: toName }}>
                                    <span style={{ color: fromName }}>TO. </span> {msg.recipient}
                                </p>
                                <p className="msgContent" style={{ color: text }}>{msg.message}</p>
                                <p className="fromName" style={{ color: fromName }}>
                                    <span>FROM. </span> {msg.sender}
                                </p>
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}

export default MessageList;