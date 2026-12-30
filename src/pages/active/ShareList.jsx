
import { useState, useRef } from "react";
import { calculateTotal } from "./calculateTotal";
import { toBlob } from "html-to-image";
import { Share2, Mail } from "lucide-react";
import { siWhatsapp, siTelegram } from "simple-icons";

export function ShareList({ listName, items, t, language }) {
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
   ${t.quantity}: ${item.quantity}
   ${t.price}: ${item.price || t.notEntered}
   ${t.status}: ${item.status === "Not Updated" ? t.notUpdated : item.status === "Bought" ? t.bought : t.missed}`;
        }).join("\n\n");

        return `🛒 ${t.shoppingListTitle}

━━━━━━━━━━━━━━━━
${t.myShoppingItems}
━━━━━━━━━━━━━━━━

${itemDetails}

━━━━━━━━━━━━━━━━
${t.totalExpenses} ${calculateTotal(items)}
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
                {t.shareList}
            </button>

            {showOptions && (
                <div className="share-options">
                    <button onClick={handleDownloadImage}>
                        {t.downloadImage}
                    </button>

                    <button onClick={() => {
                        setShowTextOptions(!showTextOptions);
                    }}>
                        {t.shareAsText}
                    </button>

                    {showTextOptions && (
                        <div className="text-share-options">
                            <button onClick={handleEmailShare}>
                                <Mail size={18} />
                                {t.email}
                            </button>

                            <button onClick={handleWhatsAppShare}>
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                    <path d={siWhatsapp.path} />
                                </svg>
                                {t.whatsapp}
                            </button>

                            <button onClick={handleTelegramShare}>
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                    <path d={siTelegram.path} />
                                </svg>
                                {t.telegram}
                            </button>
                        </div>
                    )}
                </div>
            )}

            <div
                className="share-image"
                ref={imageRef}
                dir={language === "fa" ? "rtl" : "ltr"}
            >
                <h2>{listName}</h2>

                <div className="shopping-items-header">
                    <div className="header-item-details">
                        <span>{t.itemName}</span>
                        <span>{t.quantity}</span>
                    </div>

                    <span className="header-price">{t.price}</span>
                    <span className="header-save"></span>
                    <span className="header-status">{t.status}</span>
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

                                <button>{t.save}</button>

                                <select value={item.status} disabled>
                                    <option value="Not Updated">{t.notUpdated}</option>
                                    <option value="Bought">{t.bought}</option>
                                    <option value="Missed">{t.missed}</option>
                                </select>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="total-expenses">
                    {t.totalExpenses} {calculateTotal(items)}
                </div>
            </div>
        </div>
    );
}
