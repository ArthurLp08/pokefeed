type Props = { label: string; value: number; max?: number };

export default function StatBar({ label, value, max = 200 }: Props) {
    let percentage = Math.min((value/max) * 100, 100);
    let color = ""

    if (percentage < 50){
        color = "#ef5350"
    }else{
        color = "#43c463";
    }

    return(
        <div className="h-2 mx-2 rounded-full bg-[#e5e7eb]" style={{width: max}}>
        <div
            className="h-2 rounded-full"
            style={{ width: `${percentage}%`, backgroundColor: color }}
        />
        </div>
    )
}