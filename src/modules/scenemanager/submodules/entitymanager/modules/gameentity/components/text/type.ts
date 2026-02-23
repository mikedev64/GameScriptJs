type TAlignmentPosition1 = "Top" | "Center" | "Bottom"
type TAlingmentPosition2 = "Left" | "Center" | "Right"

export default interface IComponentText {
        font: string;
        size: number;
        widthBox: number;
        heigthBox: number;
        alignment: `${TAlignmentPosition1}-${TAlingmentPosition2}`;
}