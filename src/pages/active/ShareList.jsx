import { useState, useRef } from "react";
import { calculateTotal } from "./calculateTotal";
import { toBlob } from "html-to-image";
import { Share2 } from "lucide-react";
import { siWhatsapp, siTelegram } from "simple-icons";
import { Mail } from "lucide-react";

export function ShareList({ listName, items }){
    const [showOptions, setShowOptions] = useState(false);
    const imageRef = useRef(null);
    const [showTextOptions, setShowTextOptions] = useState(false);

    async function generateImage() {
    const image = await toBlob(imageRef.current);
    return image;
    }

    async function handleDownloadImage() {
    const image = await generateImage();

    if (!image) return;

    const link = document.createElement("a");
    link.download = `${listName || "shopping-list"}.png`;
    link.href = URL.createObjectURL(image);
    link.click();

    URL.revokeObjectURL(link.href);
}


function generateText() {
    const itemDetails = items.map((item, index) => {
        return `${index + 1}. ${item.name}
   Quantity: ${item.quantity}
   Price: ${item.price || "Not entered"}
   Status: ${item.status}`;
    }).join("\n\n");

    return `🛒 ${listName}

━━━━━━━━━━━━━━━━
MY SHOPPING ITEMS
━━━━━━━━━━━━━━━━

${itemDetails}

━━━━━━━━━━━━━━━━
Total Expenses: ${calculateTotal(items)}
━━━━━━━━━━━━━━━━`;
}

function handleWhatsAppShare() {
    const text = generateText();
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
}


function handleTelegramShare() {
    const text = generateText();
    const url = `https://t.me/share/url?url=&text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
}


function handleEmailShare() {
    const text = generateText();
    const subject = encodeURIComponent(listName || "My Shopping List");
    const body = encodeURIComponent(text);

    const url = `https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}`;

    window.open(url, "_blank");
}



    return (
    <div className="share-list">
       <button onClick={() => {
    setShowOptions(!showOptions);
}}>
    <Share2 size={18} />
    Share List
</button>

        {showOptions && (
            <div className="share-options">
                <button onClick={handleDownloadImage}>
    Download Image
</button>

                <button onClick={() => {
    setShowTextOptions(!showTextOptions);
}}>
    Share as Text
</button>
{showTextOptions && (
    <div className="text-share-options">
       <button onClick={handleEmailShare}>
    <Mail size={18} />
    Email
</button>

<button onClick={handleWhatsAppShare}>
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d={siWhatsapp.path} />
    </svg>
    WhatsApp
</button>

<button onClick={handleTelegramShare}>
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d={siTelegram.path} />
    </svg>
    Telegram
</button>
    </div>
)}
            </div>
        )}

       <div className="share-image" ref={imageRef}>
    <h2>{listName}</h2>

    <div className="shopping-items-header">
        <div className="header-item-details">
            <span>Item Name</span>
            <span>Quantity</span>
        </div>

        <span className="header-price">Price</span>
        <span className="header-save"></span>
        <span className="header-status">Status</span>
    </div>

    <div className="shopping-items-list">
        {items.map((item, index) => (
            <div className="shopping-item" key={index}>
                <div className="shopping-item-details">
                    <div className="item-details">
                        <span className="item-name">{item.name}</span>
                        <span className="item-quantity">{item.quantity}</span>
                    </div>

                    <input
                        type="number"
                        value={item.price}
                        readOnly
                    />

                    <button>Save</button>

                    <select value={item.status} disabled>
                        <option>Not Updated</option>
                        <option>Bought</option>
                        <option>Missed</option>
                    </select>
                </div>
            </div>
        ))}
    </div>

    <div className="total-expenses">
        Total Expenses: {calculateTotal(items)}
    </div>
</div>
    </div>
);
}