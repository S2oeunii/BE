import React, { useCallback, useState, useEffect } from 'react';
import GuestbookForm from '@/components/GuestbookForm'; // 방명록 메시지 작성 폼
import MessageList from '@/components/MessageList'; // 수집한 메시지 정렬
import pb from '@/utils/pocketbase'; // 메시지 데이터 포켓베이스
import "./GuestBook.css"; // css

function GuestBook() {
    const [messages, setMessages] = useState([]);

    const fetchMessages = useCallback(async () => {
        try {
            const records = await pb.collection('messages').getFullList({
                sort: '-created',
                $autoCancel: false, // 자동 취소 기능 비활성화
            });
            setMessages(records);
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    }, []);

    useEffect(() => {
        fetchMessages();
    }, [fetchMessages]);

    return (
        <div className="guestbook-container">
            <div className="guestbook-input-area">
                <div className='title'>
                    <h1>학생들에게 축하 메시지를 보내주세요!</h1>
                </div>
                <GuestbookForm onMessageSent={fetchMessages} />
            </div>
            <MessageList messages={messages} />
        </div>
    );
    }
    
export default GuestBook;
