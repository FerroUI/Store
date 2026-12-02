//! The units of the WinUI theme the storefront needs (FerroUI/docs/apps.md, section 2): the build
//! reads the sources of the crate, finds the controls they make, and writes the table `main.rs`
//! constructs the theme with.

fn main() {
    ferroui_build::Build::from_env().type_system(ferroui_build::TypeSystem::Model).theme("WinUITheme").run();
}
