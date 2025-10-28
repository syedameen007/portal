// client/src/pages/VideoInterview.jsx

import React from 'react';
import { useParams } from 'react-router-dom';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useUser } from '@clerk/clerk-react';

const VideoInterview = () => {
    const { meetingId } = useParams();
    const { user } = useUser();

    // Check if user is loaded
    if (!user) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    const myMeeting = async (element) => {
        const appID = parseInt(import.meta.env.VITE_ZEGO_APP_ID);
        const serverSecret = import.meta.env.VITE_ZEGO_SERVER_SECRET;

        // Generate a kit token for authentication
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
            appID,
            serverSecret,
            meetingId,
            user.id, // User's unique ID from Clerk
            user.fullName || "User" // User's name from Clerk
        );

        // Create a Zego instance
        const zp = ZegoUIKitPrebuilt.create(kitToken);

        // Join the room
        zp.joinRoom({
            container: element,
            sharedLinks: [
                {
                    name: 'Copy Interview Link',
                    url: `${window.location.protocol}//${window.location.host}${window.location.pathname}`,
                },
            ],
            scenario: {
                mode: ZegoUIKitPrebuilt.OneONoneCall, // For one-on-one interviews
            },
            showScreenSharingButton: true,
            onLeaveRoom: () => {
                // Redirect user after leaving the call
                window.location.href = '/dashboard/manage-jobs';
            }
        });
    };

    return (
        <div className="w-screen h-screen" ref={myMeeting}>
            {/* The video call UI will be rendered here */}
        </div>
    );
};

export default VideoInterview;