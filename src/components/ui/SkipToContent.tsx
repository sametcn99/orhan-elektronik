export function SkipToContent() {
  return (
    <a
      data-umami-event="navigation_click"
      data-umami-event-location="skip_link"
      data-umami-event-destination="main_content"
      href="#main-content"
      className="skip-to-content"
    >
      Ana içeriğe geç
    </a>
  )
}
