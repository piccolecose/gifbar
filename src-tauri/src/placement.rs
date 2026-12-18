//! Where the popup window opens, in physical pixels.

type Rect = (i32, i32, i32, i32);

const MARGIN: i32 = 8;

pub fn popup_position(icon: Option<Rect>, window: (i32, i32), work_area: Rect) -> (i32, i32) {
    let (wa_x, wa_y, wa_w, wa_h) = work_area;
    let (win_w, win_h) = window;
    let clamp = |v: i32, lo: i32, hi: i32| v.min(hi).max(lo);

    let Some((x, y, w, h)) = icon else {
        return (wa_x + wa_w - win_w - MARGIN, wa_y + MARGIN);
    };

    let left = clamp(x + w / 2 - win_w / 2, wa_x, wa_x + wa_w - win_w);
    let in_bottom_half = y + h / 2 > wa_y + wa_h / 2;
    let top = if in_bottom_half { y - win_h } else { y + h };
    (left, clamp(top, wa_y, wa_y + wa_h - win_h))
}

#[cfg(test)]
mod tests {
    use super::popup_position;

    const WORK_AREA: (i32, i32, i32, i32) = (0, 24, 1920, 1056);
    const WINDOW: (i32, i32) = (440, 380);

    #[test]
    fn opens_below_a_tray_icon_at_the_top_and_centres_on_it() {
        let icon = (1000, 0, 24, 24);
        assert_eq!(popup_position(Some(icon), WINDOW, WORK_AREA), (792, 24));
    }

    #[test]
    fn opens_above_a_tray_icon_at_the_bottom() {
        let icon = (1400, 1056, 24, 24);
        assert_eq!(
            popup_position(Some(icon), WINDOW, (0, 0, 1920, 1056)),
            (1192, 676)
        );
    }

    #[test]
    fn clamps_to_the_right_edge_of_the_work_area() {
        let icon = (1900, 0, 20, 24);
        assert_eq!(popup_position(Some(icon), WINDOW, WORK_AREA), (1480, 24));
    }

    #[test]
    fn opens_at_the_top_right_without_an_icon() {
        assert_eq!(popup_position(None, WINDOW, WORK_AREA), (1472, 32));
    }
}
