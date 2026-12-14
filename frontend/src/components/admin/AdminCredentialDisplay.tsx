import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { FaCertificate, FaTrophy } from "react-icons/fa";

const AdminCredentialDisplay = () => {

    const [credentials, setCredentials] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCredential = async() => {
            const { data, error } = await supabase
                .from("certificates")
                .select("*")
                .order("created_at", {ascending: false});
            if (error) {
                console.error("Error fetching projects:", error);
            } else {
                setCredentials(data || []);
            }
            setLoading(false);
        };
        fetchCredential();
    }, []);


    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((s) => (
                    <div key={s} className="h-24 bg-zinc-900/40 animate-pulse rounded-xl border border-zinc-800/50" />
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {credentials.map((data) => {
                // Certificates get a certificate icon, everything else a trophy
                const isCert = /certif|course|training|license/i.test(data.title);
                return (
                    <div
                        key={data.id}
                        className="group flex items-start gap-4 p-5 rounded-xl border border-accent/10 bg-accent/5
                                   hover:-translate-y-1 hover:border-accent/50
                                   hover:shadow-[0_0_25px_0_rgba(178,250,255,0.12)]
                                   transition-all duration-300"
                    >
                        <div className="shrink-0 p-3 rounded-lg bg-accent/10 text-accent text-xl
                                        group-hover:bg-accent group-hover:text-background transition-colors duration-300">
                            {isCert ? <FaCertificate /> : <FaTrophy />}
                        </div>
                        <div>
                            <h3 className="text-white font-semibold leading-snug">{data.title}</h3>
                            <p className="text-sm text-accent/60 mt-1">{data.organization}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
    // if (loading) {
    //     return (
    //         <div className="flex gap-5 flex-col md:flex-row md:flex-wrap">
    //             {[1, 2, 3, 4, 5].map((skeleton) => (
    //                 <div key={skeleton} className="w-[30%] h-15 bg-zinc-900/40 animate-pulse rounded-2xl border border-zinc-800/50"/> 
    //             ))}
    //         </div>
    //     );
    // };

    // return (

    //     // ======== CREDENTIAL CARDS ======== 
    //     <div className="flex gap-5 flex-col md:flex-row md:flex-wrap">
    //         {credentials.map((data) => (
    //             <div className="border border-accent/10 items-center px-4 py-2 rounded-xl bg-accent/5 text-sm md:text-base">
    //                 <div className="text-white font-semibold">{data.title}</div>
    //                 <div className="text-xs text-accent/50">{data.organization}</div>
    //             </div>
    //         ))}
    //     </div>
    // )
};

export default AdminCredentialDisplay;